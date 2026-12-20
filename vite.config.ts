import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import type { IncomingMessage, ServerResponse } from 'node:http';
import { detectProvider, generateWithAi } from './api/generate.js';

function readJsonBody(req: IncomingMessage): Promise<Record<string, unknown>> {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += String(chunk);
    });
    req.on('end', () => {
      try {
        resolve(raw ? (JSON.parse(raw) as Record<string, unknown>) : {});
      } catch (err) {
        reject(err);
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res: ServerResponse, status: number, payload: unknown): void {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export default defineConfig(({ mode }) => {
  // Load server-side env vars (not exposed to the browser bundle).
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [
      react(),
      {
        name: 'scavanger-clue-api',
        configureServer(server) {
          server.middlewares.use('/api/status', (_req, res) => {
            const provider = detectProvider({ ...process.env, ...env });
            sendJson(res, 200, { aiAvailable: Boolean(provider), provider });
          });

          server.middlewares.use('/api/generate', async (req, res) => {
            if (req.method !== 'POST') {
              sendJson(res, 405, { error: 'Method not allowed' });
              return;
            }
            try {
              const body = await readJsonBody(req);
              const locations = Array.isArray(body.locations) ? body.locations : [];
              const options =
                typeof body.options === 'object' && body.options !== null
                  ? (body.options as Record<string, unknown>)
                  : {};

              if (locations.length !== 5) {
                sendJson(res, 400, { error: 'Exactly 5 campus locations are required.' });
                return;
              }

              const result = await generateWithAi(locations, options, {
                ...process.env,
                ...env,
              });
              sendJson(res, 200, result);
            } catch (err) {
              sendJson(res, 503, {
                error: err instanceof Error ? err.message : 'AI clue generation failed.',
              });
            }
          });
        },
      },
    ],
  };
});
