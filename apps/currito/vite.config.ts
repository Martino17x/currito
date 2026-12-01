import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import {
  processGeminiRequest,
  readJsonBody,
  type NodeLikeReq,
  type NodeLikeRes,
} from './api/chat.ts';

function getCwd(): string {
  const proc = (globalThis as unknown as { process?: { cwd?: () => string } }).process;
  return proc?.cwd?.() ?? '.';
}

/**
 * Middleware local para desarrollo (`pnpm dev`): sirve POST /api/chat leyendo
 * GEMINI_API_KEY (o VITE_GEMINI_API_KEY) en el servidor Node de Vite, sin
 * exponer nunca la clave al bundle del navegador.
 */
function localApiChatPlugin(apiKey: string): Plugin {
  return {
    name: 'currito-local-api-chat',
    configureServer(server) {
      server.middlewares.use('/api/chat', async (req, res, next) => {
        const nodeReq = req as unknown as NodeLikeReq;
        const nodeRes = res as unknown as NodeLikeRes;
        if (nodeReq.method !== 'POST') {
          next();
          return;
        }
        try {
          const payload = await readJsonBody(nodeReq);
          const result = await processGeminiRequest(payload, apiKey);
          nodeRes.statusCode = result.status;
          nodeRes.setHeader('Content-Type', 'application/json; charset=utf-8');
          nodeRes.end(JSON.stringify(result.body));
        } catch {
          nodeRes.statusCode = 400;
          nodeRes.setHeader('Content-Type', 'application/json; charset=utf-8');
          nodeRes.end(JSON.stringify({ error: 'Invalid request' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, getCwd(), '');
  const apiKey = (env.GEMINI_API_KEY || env.VITE_GEMINI_API_KEY || '').trim();
  return {
    plugins: [react(), localApiChatPlugin(apiKey)],
  };
});
