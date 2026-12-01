import { useEffect, useRef, useState, type ReactNode } from 'react';
import { matchPath, useLocation } from 'react-router-dom';
import { useResumeStore } from '../../store/resumeStore';
import { CloudMediaModal } from '../ui/CloudMediaModal';
import { SparklesIcon, XIcon } from '../ui/icons';

const TOUR_SEEN_STORAGE = 'currito:onboarding-seen:v1';

export interface TourStep {
  target: string;
  title: string;
  description: string;
}

const HOME_TOUR_STEPS: TourStep[] = [
  {
    target: 'new-cv-btn',
    title: '1. Creá un CV desde cero o filtrá por rubro',
    description:
      'Desde este botón podés abrir un lienzo A4 en blanco o buscar plantillas por profesión.',
  },
  {
    target: 'templates-gallery',
    title: '2. Galería visual con más de 50 diseños',
    description:
      'Hacé clic en cualquiera de las tarjetas para abrir el diseño precargado y empezar a editarlo.',
  },
];

const BUILDER_TOUR_STEPS: TourStep[] = [
  {
    target: 'sections-panel',
    title: '1. Completá y ordená tus secciones',
    description:
      'Tocá cualquier sección para editar tus datos o arrastralas para cambiar el orden. Usá Ctrl+Z si te equivocás.',
  },
  {
    target: 'template-select',
    title: '2. Cambiá de diseño en vivo',
    description:
      'Probá cualquiera de las más de 50 plantillas sin perder nada de lo que escribiste.',
  },
  {
    target: 'theme-btn',
    title: '3. Personalizá colores y 113 tipografías',
    description:
      'Aplicá paletas editoriales en 1 clic, elegí entre 113 fuentes y ajustá tamaños, columnas o estilos de títulos.',
  },
  {
    target: 'ats-btn',
    title: '4. Verificá que pase los filtros ATS',
    description:
      'El escáner revisa fechas, contacto, encabezados y que todo entre en una hoja A4.',
  },
  {
    target: 'export-pdf-btn',
    title: '5. Descargá tu PDF listo para enviar',
    description:
      'Tocá Imprimir o presioná Ctrl+P para generar tu PDF A4 con todos los colores.',
  },
];

interface ChatMsg {
  id: string;
  role: 'assistant' | 'user';
  text: string;
  image?: string;
  generatedImage?: string;
  highlightTarget?: string;
}

/** Renderiza texto estilo Gemini/ChatGPT: párrafos limpios, negritas, listas y atajos sin mostrar ## ni **. */
function renderInline(line: string): ReactNode[] {
  const tokens = line.split(/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g);
  return tokens.map((tok, i) => {
    if (tok.startsWith('**') && tok.endsWith('**')) {
      return <strong key={i}>{tok.slice(2, -2)}</strong>;
    }
    if (tok.startsWith('`') && tok.endsWith('`')) {
      return <kbd key={i} className="ai-kbd">{tok.slice(1, -1)}</kbd>;
    }
    if (tok.startsWith('*') && tok.endsWith('*') && tok.length > 2) {
      return <em key={i}>{tok.slice(1, -1)}</em>;
    }
    return tok;
  });
}

function FormattedMessage({ text }: { text: string }) {
  const blocks = text.replace(/\r\n/g, '\n').split(/\n{2,}/);
  return (
    <div className="ai-formatted">
      {blocks.map((block, bIdx) => {
        const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
        if (!lines.length) return null;

        if (lines.every((l) => /^[-•*]\s+/.test(l))) {
          return (
            <ul key={bIdx} className="ai-list">
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.replace(/^[-•*]\s+/, ''))}</li>
              ))}
            </ul>
          );
        }

        if (lines.every((l) => /^\d+[.)]\s+/.test(l))) {
          return (
            <ol key={bIdx} className="ai-list">
              {lines.map((l, i) => (
                <li key={i}>{renderInline(l.replace(/^\d+[.)]\s+/, ''))}</li>
              ))}
            </ol>
          );
        }

        return (
          <div key={bIdx} className="ai-para-group">
            {lines.map((line, lIdx) => {
              const headingMatch = /^#{1,4}\s+(.*)$/.exec(line);
              if (headingMatch) {
                return (
                  <p key={lIdx} className="ai-subhead">
                    {renderInline(headingMatch[1])}
                  </p>
                );
              }
              return <p key={lIdx}>{renderInline(line)}</p>;
            })}
          </div>
        );
      })}
    </div>
  );
}

function isImageEditRequest(prompt: string): boolean {
  const q = prompt.toLowerCase();
  return /cambi|modific|poneme|ponele|ropa|traje|camisa|saco|fondo|cara|rostro|sonris|pelo|cabello|luz|ilumin|retoq|retoc|edit|vestimenta|anteojos|lentes|corbata|profesional|blanqu|mejor[aá]/.test(
    q,
  );
}

function getLocalAnswer(question: string): { reply: string; highlight?: string } {
  const q = question.toLowerCase();
  if (q.includes('ctrl') || q.includes('atajo') || q.includes('deshacer') || q.includes('volver atras') || q.includes('copiar') || q.includes('pegar')) {
    return {
      reply:
        'Tenés atajos de teclado activos en todo el editor:\n\n- `Ctrl+Z`: deshacer el último cambio (también tenés los botones ↶ y ↷ en la barra superior).\n- `Ctrl+Y` o `Ctrl+Shift+Z`: rehacer.\n- `Ctrl+C` / `Ctrl+X` / `Ctrl+V`: copiar, cortar y pegar elementos libres del diseño (y si copiás una imagen de tu PC y tocás `Ctrl+V`, se pega directo en la hoja).\n- `Ctrl+D`: duplicar el elemento seleccionado.\n- `Ctrl+P`: exportar a PDF · `Ctrl+S`: descargar respaldo JSON.',
    };
  }
  if (q.includes('drive') || q.includes('nube') || q.includes('dropbox') || q.includes('onedrive') || q.includes('importar foto')) {
    return {
      reply:
        'Podés importar fotos desde tu computadora, Google Drive, Dropbox, OneDrive o un enlace directo tocando "Desde la nube" en Datos personales o el botón "+ Imagen" arriba de la vista previa.',
      highlight: 'sections-panel',
    };
  }
  if (q.includes('plantilla') || q.includes('profesion') || q.includes('diseño')) {
    return {
      reply:
        'Contás con más de 50 plantillas profesionales y 12 paletas de color listas en 1 clic. Podés cambiar de plantilla desde el selector superior o ajustar los colores desde el panel Tema sin perder tus datos.',
      highlight: 'template-select',
    };
  }
  if (q.includes('color') || q.includes('letra') || q.includes('fuente') || q.includes('tipograf') || q.includes('tema')) {
    return {
      reply:
        'Desde el botón Tema tenés 12 paletas editoriales en 1 clic, 6 colores personalizables, 113 tipografías con buscador y controles `A−` / `A+` para agrandar o achicar la letra.',
      highlight: 'theme-btn',
    };
  }
  if (q.includes('pdf') || q.includes('descarg') || q.includes('imprim')) {
    return {
      reply:
        'Tocá el botón Imprimir / PDF arriba de la vista previa o presioná `Ctrl+P` para descargar tu currículum en formato A4 con todos los colores y tipografías.',
      highlight: 'export-pdf-btn',
    };
  }
  if (q.includes('ats') || q.includes('filtro')) {
    return {
      reply:
        'El botón ATS analiza tu currículum y te avisa si faltan datos de contacto, si las fechas tienen problemas o si el contenido se pasa de una hoja.',
      highlight: 'ats-btn',
    };
  }
  return {
    reply:
      'Podés editar cualquier sección desde el panel izquierdo, activar Diseño libre para mover fotos y bloques con el mouse, usar `Ctrl+Z` para deshacer cambios o adjuntarme una foto acá mismo.',
    highlight: 'sections-panel',
  };
}

interface ServerChatResponse {
  reply?: string;
  highlight?: string;
  generatedImage?: string;
  error?: string;
}

/** Llama al endpoint seguro del servidor (/api/chat) para que la API key nunca quede expuesta en el navegador. */
async function callServerChat(params: {
  mode: 'chat' | 'image-edit';
  message: string;
  history: Array<{ role: 'assistant' | 'user'; text: string }>;
  image?: string;
}): Promise<ServerChatResponse> {
  const res = await fetch('/api/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params),
  });
  const contentType = res.headers.get('content-type') ?? '';
  if (!res.ok || !contentType.includes('application/json')) {
    throw new Error(`HTTP ${res.status}`);
  }
  return (await res.json()) as ServerChatResponse;
}

export function AiAssistant() {
  const location = useLocation();
  const match = matchPath('/cv/:resumeId', location.pathname);
  const activeResumeId = match?.params.resumeId ?? null;
  const isBuilder = Boolean(activeResumeId);
  const steps = isBuilder ? BUILDER_TOUR_STEPS : HOME_TOUR_STEPS;

  const setBasicsPhoto = useResumeStore((s) => s.setBasicsPhoto);
  const addFreeElement = useResumeStore((s) => s.addFreeElement);

  const [open, setOpen] = useState(false);
  const [tourIndex, setTourIndex] = useState<number | null>(null);
  const [highlightTarget, setHighlightTarget] = useState<string | null>(null);
  const [input, setInput] = useState('');
  const [pendingImage, setPendingImage] = useState<string | null>(null);
  const [cloudModalOpen, setCloudModalOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text: 'Hola, ¿en qué te puedo ayudar hoy?',
    },
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const seen = window.localStorage.getItem(TOUR_SEEN_STORAGE);
      if (!seen) {
        window.localStorage.setItem(TOUR_SEEN_STORAGE, '1');
        setTourIndex(0);
      }
    } catch {
      /* noop */
    }
  }, []);

  const activeTarget = tourIndex !== null ? steps[tourIndex]?.target : highlightTarget;

  useEffect(() => {
    document.querySelectorAll('[data-tour-glow="true"]').forEach((el) => {
      el.removeAttribute('data-tour-glow');
    });
    if (!activeTarget) return;
    const el = document.querySelector(`[data-tour="${activeTarget}"]`);
    if (el) {
      el.setAttribute('data-tour-glow', 'true');
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    return () => {
      document.querySelectorAll('[data-tour-glow="true"]').forEach((node) => {
        node.removeAttribute('data-tour-glow');
      });
    };
  }, [activeTarget, location.pathname]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  const handleStartTour = () => {
    setHighlightTarget(null);
    setTourIndex(0);
  };

  const applyPhotoToResume = (imgDataUrl: string, mode: 'profile' | 'canvas') => {
    if (!activeResumeId) return;
    if (mode === 'profile') {
      setBasicsPhoto(activeResumeId, imgDataUrl);
    } else {
      addFreeElement(activeResumeId, {
        kind: 'image',
        x: 520,
        y: 64,
        width: 150,
        height: 185,
        rotate: 0,
        zIndex: 16,
        opacity: 1,
        src: imgDataUrl,
        objectFit: 'cover',
        shapeType: 'rounded',
        borderRadius: 12,
      });
    }
  };

  const handleSend = async (textToSend?: string) => {
    const q = (textToSend ?? input).trim();
    const imgToSend = pendingImage;
    if ((!q && !imgToSend) || loading) return;

    const effectivePrompt = q || 'Analizá esta foto y decime cómo mejorarla para un currículum profesional.';
    setInput('');
    setPendingImage(null);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: effectivePrompt, image: imgToSend ?? undefined },
    ]);

    setLoading(true);
    try {
      const mode: 'chat' | 'image-edit' =
        imgToSend && isImageEditRequest(effectivePrompt) ? 'image-edit' : 'chat';
      const data = await callServerChat({
        mode,
        message: effectivePrompt,
        history: messages.slice(-6).map((m) => ({ role: m.role, text: m.text })),
        image: imgToSend ?? undefined,
      });

      if (data.reply || data.generatedImage) {
        if (data.highlight) {
          setTourIndex(null);
          setHighlightTarget(data.highlight);
        }
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: 'assistant',
            text: data.reply || 'Listo, procesé tu consulta.',
            generatedImage: data.generatedImage,
            highlightTarget: data.highlight,
          },
        ]);
        setLoading(false);
        return;
      }
    } catch {
      // Fallback local si el endpoint no está disponible
    }
    setLoading(false);

    const local = getLocalAnswer(effectivePrompt);
    if (local.highlight) {
      setTourIndex(null);
      setHighlightTarget(local.highlight);
    }
    setMessages((prev) => [
      ...prev,
      { id: `a-${Date.now()}`, role: 'assistant', text: local.reply, highlightTarget: local.highlight },
    ]);
  };

  const currentStep = tourIndex !== null ? steps[tourIndex] : null;

  return (
    <div className="ai-assistant-root">
      {currentStep && (
        <div className="ai-tour-card" role="dialog" aria-label="Guía interactiva">
          <div className="ai-tour-card__head">
            <span className="ai-tour-badge">
              <SparklesIcon width={13} height={13} />
              Guía ({tourIndex! + 1}/{steps.length})
            </span>
            <button
              type="button"
              className="btn-icon"
              onClick={() => setTourIndex(null)}
              title="Cerrar guía"
            >
              <XIcon width={14} height={14} />
            </button>
          </div>
          <h4 className="ai-tour-card__title">{currentStep.title}</h4>
          <p className="ai-tour-card__desc">{currentStep.description}</p>
          <div className="ai-tour-card__actions">
            {tourIndex! > 0 && (
              <button
                type="button"
                className="btn-secondary btn-small"
                onClick={() => setTourIndex((i) => (i !== null && i > 0 ? i - 1 : 0))}
              >
                Anterior
              </button>
            )}
            {tourIndex! < steps.length - 1 ? (
              <button
                type="button"
                className="btn-primary btn-small"
                onClick={() => setTourIndex((i) => (i !== null ? i + 1 : 0))}
              >
                Siguiente
              </button>
            ) : (
              <button type="button" className="btn-primary btn-small" onClick={() => setTourIndex(null)}>
                Entendido
              </button>
            )}
          </div>
        </div>
      )}

      {open && (
        <aside className="ai-chat-panel" aria-label="Asistente IA de Currito">
          <div className="ai-chat-head">
            <div className="ai-chat-head__title">
              <span className="ai-orb" />
              <div>
                <strong>Currito IA</strong>
                <small>Redacción, diseño, atajos y fotos</small>
              </div>
            </div>
            <div className="ai-chat-head__btns">
              <button type="button" className="btn-icon" onClick={() => setOpen(false)}>
                <XIcon width={16} height={16} />
              </button>
            </div>
          </div>

          <div className="ai-quick-actions">
            <button type="button" className="ai-pill-btn" onClick={handleStartTour}>
              Guía rápida
            </button>
            <button
              type="button"
              className="ai-pill-btn"
              onClick={() => void handleSend('¿Qué atajos de teclado tengo como Ctrl+Z, Ctrl+C y Ctrl+V?')}
            >
              Atajos Ctrl+Z
            </button>
            <button
              type="button"
              className="ai-pill-btn"
              onClick={() => setCloudModalOpen(true)}
            >
              Adjuntar foto
            </button>
            <button
              type="button"
              className="ai-pill-btn"
              onClick={() => void handleSend('¿Cómo mejoro mi resumen profesional para pasar filtros ATS?')}
            >
              Mejorar CV
            </button>
          </div>

          <div className="ai-chat-messages">
            {messages.map((m) => (
              <div key={m.id} className={`ai-msg ai-msg--${m.role}`}>
                {m.image && <img className="ai-msg-img" src={m.image} alt="Foto adjunta" />}
                <FormattedMessage text={m.text} />
                {m.generatedImage && (
                  <div className="ai-gen-img-box">
                    <img className="ai-msg-img" src={m.generatedImage} alt="Foto editada" />
                    {isBuilder && (
                      <div className="ai-gen-img-actions">
                        <button
                          type="button"
                          className="ai-focus-btn"
                          onClick={() => applyPhotoToResume(m.generatedImage!, 'profile')}
                        >
                          Usar como foto del CV
                        </button>
                        <button
                          type="button"
                          className="ai-focus-btn"
                          onClick={() => applyPhotoToResume(m.generatedImage!, 'canvas')}
                        >
                          Insertar en la hoja
                        </button>
                      </div>
                    )}
                  </div>
                )}
                {m.highlightTarget && (
                  <button
                    type="button"
                    className="ai-focus-btn"
                    onClick={() => {
                      setTourIndex(null);
                      setHighlightTarget(m.highlightTarget!);
                    }}
                  >
                    Mostrar botón en pantalla
                  </button>
                )}
              </div>
            ))}
            {loading && (
              <div className="ai-msg ai-msg--assistant">
                <p>Procesando respuesta…</p>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {pendingImage && (
            <div className="ai-pending-img">
              <img src={pendingImage} alt="Vista previa adjunta" />
              <span>Foto adjunta — escribí qué querés cambiarle</span>
              <button
                type="button"
                className="btn-icon"
                onClick={() => setPendingImage(null)}
                title="Quitar foto"
              >
                <XIcon width={14} height={14} />
              </button>
            </div>
          )}

          <form
            className="ai-chat-form"
            onSubmit={(e) => {
              e.preventDefault();
              void handleSend();
            }}
          >
            <button
              type="button"
              className="ai-attach-btn"
              onClick={() => setCloudModalOpen(true)}
              title="Adjuntar foto (Local, Google Drive, Dropbox o OneDrive)"
              aria-label="Adjuntar foto"
            >
              +
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onPaste={(e) => {
                const items = e.clipboardData?.items;
                if (!items) return;
                for (const item of Array.from(items)) {
                  if (item.type.startsWith('image/')) {
                    const blob = item.getAsFile();
                    if (blob) {
                      e.preventDefault();
                      const reader = new FileReader();
                      reader.onload = () => {
                        if (typeof reader.result === 'string') setPendingImage(reader.result);
                      };
                      reader.readAsDataURL(blob);
                      return;
                    }
                  }
                }
              }}
              placeholder={
                pendingImage
                  ? 'Ej: Poneme saco azul marino y fondo de estudio claro…'
                  : 'Preguntame lo que necesites o pegá una foto con Ctrl+V…'
              }
            />
            <button type="submit" className="btn-primary btn-small" disabled={loading}>
              Enviar
            </button>
          </form>
        </aside>
      )}

      <div className="ai-fab-row">
        {highlightTarget && (
          <button
            type="button"
            className="ai-clear-glow-btn"
            onClick={() => setHighlightTarget(null)}
          >
            Apagar guía
          </button>
        )}
        <button
          type="button"
          className="ai-fab"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <SparklesIcon width={18} height={18} />
          <span>Asistente IA</span>
        </button>
      </div>

      <CloudMediaModal
        open={cloudModalOpen}
        title="Adjuntar foto al chat (Local o Nube)"
        onSelectImage={(src) => setPendingImage(src)}
        onClose={() => setCloudModalOpen(false)}
      />
    </div>
  );
}
