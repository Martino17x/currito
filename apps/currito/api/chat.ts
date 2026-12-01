const GEMINI_TEXT_MODELS = [
  'gemini-3.5-flash',
  'gemini-3.1-flash-lite',
  'gemini-4-hydrogen',
  'gemini-3.8-flash',
  'gemma-4-31b-it',
];

const GEMINI_IMAGE_MODELS = [
  'gemini-nano-banana-2.1',
  'gemini-3.1-flash-image',
  'gemini-3.1-flash-image-preview',
  'gemini-3-pro-image',
  'gemini-2.5-flash-image',
];

const SYSTEM_INSTRUCTION = `Sos "Currito IA", un asistente conversacional experto integrado en Currito (estudio de currículums).
Respondé como Gemini o ChatGPT: en español natural, claro, directo y bien redactado.
Reglas de estilo OBLIGATORIAS:
- NO uses encabezados markdown con signos numeral (## o ###).
- NO llenes la respuesta de emojis ni stickers decorativos; mantené un tono limpio y profesional.
- Podés usar párrafos cortos, negritas puntuales y listas simples con guiones solo cuando ordenen mejor la explicación.
- Nunca menciones claves de API ni problemas de configuración interna.

Conocés todas las funciones reales de Currito:
- Atajos de teclado: Ctrl+Z (deshacer), Ctrl+Y o Ctrl+Shift+Z (rehacer), Ctrl+C / Ctrl+X / Ctrl+V (copiar, cortar y pegar elementos libres o pegar imágenes directo en la hoja), Ctrl+D (duplicar), Ctrl+P (imprimir/PDF), Ctrl+S (respaldo JSON).
- Diseño libre: permite seleccionar, mover, rotar, escalar, cambiar fuente/tamaño/color y superponer en capas (Traer adelante / Enviar atrás) cualquier sección, la foto de perfil, el contacto y elementos libres (+ Texto, + Imagen, + Forma).
- Tema y Diseño: más de 50 plantillas, 12 paletas de color en 1 clic (incluida Salvia Franja Lateral, Grafito Arco Derecho, Lila Pastel, Azul Acero Píldoras), 6 selectores de color, 113 tipografías con buscador y controles A- / A+.
- Importación: fotos desde dispositivo local, portapapeles (Ctrl+V), Google Drive, Dropbox, OneDrive y URL; CVs en formato JSON de Currito o JSON Resume.

Si la pregunta se relaciona con un botón de la pantalla, agregá al final en una línea aparte EXACTAMENTE uno de estos códigos:
[HIGHLIGHT:sections-panel]
[HIGHLIGHT:template-select]
[HIGHLIGHT:theme-btn]
[HIGHLIGHT:ats-btn]
[HIGHLIGHT:export-pdf-btn]
[HIGHLIGHT:new-cv-btn]`;

interface ChatHistoryItem {
  role: 'assistant' | 'user';
  text: string;
}

export interface ChatPayload {
  mode?: 'chat' | 'image-edit';
  message?: string;
  history?: ChatHistoryItem[];
  image?: string;
}

export interface NodeLikeReq {
  method?: string;
  body?: unknown;
  on?: (event: string, cb: (chunk?: Uint8Array | string) => void) => void;
}

export interface NodeLikeRes {
  statusCode: number;
  setHeader: (name: string, value: string) => void;
  end: (chunk?: string) => void;
}

interface FetchLikeResponse {
  ok: boolean;
  status: number;
  json: () => Promise<unknown>;
}

type FetchFn = (
  url: string,
  init?: { method?: string; headers?: Record<string, string>; body?: string; signal?: AbortSignal },
) => Promise<FetchLikeResponse>;

function getFetch(): FetchFn {
  return (globalThis as unknown as { fetch: FetchFn }).fetch;
}

async function fetchWithTimeout(
  url: string,
  init: { method?: string; headers?: Record<string, string>; body?: string },
  timeoutMs: number,
): Promise<FetchLikeResponse> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await getFetch()(url, { ...init, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

function getEnvVar(name: string): string {
  const proc = (globalThis as unknown as { process?: { env?: Record<string, string | undefined> } })
    .process;
  return (proc?.env?.[name] ?? '').trim();
}

function splitDataUrl(dataUrl: string): { mimeType: string; data: string } | null {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl);
  if (!match) return null;
  return { mimeType: match[1], data: match[2] };
}

function sendJson(res: NodeLikeRes, status: number, data: unknown) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(data));
}

export function readJsonBody(req: NodeLikeReq): Promise<ChatPayload> {
  if (req.body && typeof req.body === 'object') {
    return Promise.resolve(req.body as ChatPayload);
  }
  if (typeof req.body === 'string') {
    return Promise.resolve(JSON.parse(req.body) as ChatPayload);
  }
  return new Promise((resolve, reject) => {
    if (!req.on) {
      resolve({});
      return;
    }
    const parts: string[] = [];
    const decoder = new TextDecoder();
    req.on('data', (chunk) => {
      if (!chunk) return;
      parts.push(typeof chunk === 'string' ? chunk : decoder.decode(chunk, { stream: true }));
    });
    req.on('end', () => {
      try {
        const raw = parts.join('') + decoder.decode();
        resolve(raw ? (JSON.parse(raw) as ChatPayload) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

export async function processGeminiRequest(
  payload: ChatPayload,
  apiKey: string,
): Promise<{ status: number; body: Record<string, unknown> }> {
  const mode = payload.mode ?? 'chat';
  const message = (payload.message ?? '').trim();
  const image = payload.image;
  const history = Array.isArray(payload.history) ? payload.history.slice(-6) : [];

  if (!apiKey) {
    return { status: 503, body: { error: 'AI service not configured' } };
  }
  if (!message && !image) {
    return { status: 400, body: { error: 'Missing message or image' } };
  }

  // ===== MODO EDICIÓN GENERATIVA DE IMÁGENES =====
  if (mode === 'image-edit' && image) {
    const parsed = splitDataUrl(image);
    if (!parsed) {
      return { status: 400, body: { error: 'Invalid image payload' } };
    }
    let sawQuota = false;
    for (const model of GEMINI_IMAGE_MODELS) {
      try {
        const res = await fetchWithTimeout(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              contents: [
                {
                  role: 'user',
                  parts: [
                    {
                      text: `Editá esta fotografía de currículum respetando la identidad de la persona según esta instrucción del usuario: ${message}. Devolvé una imagen realista, profesional y de alta calidad.`,
                    },
                    {
                      inline_data: {
                        mime_type: parsed.mimeType,
                        data: parsed.data,
                      },
                    },
                  ],
                },
              ],
              generationConfig: {
                responseModalities: ['TEXT', 'IMAGE'],
              },
            }),
          },
          22000,
        );
        if (res.status === 429) {
          sawQuota = true;
          continue;
        }
        if (!res.ok) continue;

        const json = (await res.json()) as {
          candidates?: Array<{
            content?: {
              parts?: Array<{
                text?: string;
                inlineData?: { mimeType?: string; data?: string };
                inline_data?: { mime_type?: string; data?: string };
              }>;
            };
          }>;
        };
        const parts = json.candidates?.[0]?.content?.parts ?? [];
        let outText = '';
        let outImg: string | undefined;
        for (const p of parts) {
          if (p.text) outText += `${p.text}\n`;
          const inline = p.inlineData ?? p.inline_data;
          if (inline?.data) {
            const mime =
              ('mimeType' in inline && inline.mimeType) ||
              ('mime_type' in inline && inline.mime_type) ||
              'image/png';
            outImg = `data:${mime};base64,${inline.data}`;
          }
        }
        if (outImg) {
          return {
            status: 200,
            body: {
              reply:
                outText.trim() ||
                'Listo, generé la versión editada de tu foto. Podés aplicarla directo a tu CV con los botones de abajo.',
              generatedImage: outImg,
            },
          };
        }
      } catch {
        // intentar siguiente modelo
      }
    }
    return {
      status: 200,
      body: {
        quotaLimited: sawQuota,
        reply:
          'En este momento el motor de edición de imágenes está con límite de uso alcanzado y no pudo modificar la ropa o el fondo de la foto. Probá de nuevo más tarde o avisame si querés que analice la foto o te ayude con el texto de tu CV.',
      },
    };
  }

  // ===== MODO CHAT + VISIÓN =====
  const recent = history.map((m) => ({
    role: m.role === 'assistant' ? 'model' : 'user',
    parts: [{ text: m.text }],
  }));

  const currentParts: Array<Record<string, unknown>> = [{ text: message }];
  if (image) {
    const parsed = splitDataUrl(image);
    if (parsed) {
      currentParts.push({
        inline_data: { mime_type: parsed.mimeType, data: parsed.data },
      });
    }
  }

  const contents = [...recent, { role: 'user', parts: currentParts }];

  for (const model of GEMINI_TEXT_MODELS) {
    try {
      const res = await fetchWithTimeout(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            system_instruction: { parts: [{ text: SYSTEM_INSTRUCTION }] },
            contents,
          }),
        },
        9000,
      );
      if (!res.ok) continue;
      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const raw = data.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
      if (!raw) continue;
      const match = /\[HIGHLIGHT:([a-z-]+)\]/i.exec(raw);
      const cleanReply = raw.replace(/\[HIGHLIGHT:[a-z-]+\]/gi, '').trim();
      return {
        status: 200,
        body: {
          reply: cleanReply,
          highlight: match?.[1],
        },
      };
    } catch {
      // probar siguiente modelo
    }
  }

  return { status: 502, body: { error: 'Upstream AI temporarily unavailable' } };
}

export default async function handler(req: NodeLikeReq, res: NodeLikeRes) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    sendJson(res, 405, { error: 'Method not allowed' });
    return;
  }

  const apiKey = getEnvVar('GEMINI_API_KEY') || getEnvVar('VITE_GEMINI_API_KEY');
  try {
    const payload = await readJsonBody(req);
    const result = await processGeminiRequest(payload, apiKey);
    sendJson(res, result.status, result.body);
  } catch {
    sendJson(res, 400, { error: 'Invalid JSON request' });
  }
}
