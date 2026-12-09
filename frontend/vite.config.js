import { spawn } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BACKEND_DIR = path.resolve(__dirname, '../backend');
const UVICORN_BIN = path.join(BACKEND_DIR, 'venv/bin/uvicorn');

function isPortListening(port, host = '127.0.0.1') {
  return new Promise((resolve) => {
    const socket = net.createConnection({ port, host });
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('error', () => {
      socket.destroy();
      resolve(false);
    });
  });
}

/**
 * Automatically starts the FastAPI backend during `npm run dev` if port 8000
 * is not already running, so `/api/contact` works with a single command.
 */
function autoStartFastApiBackend() {
  let backendProc = null;

  const stopBackend = () => {
    if (backendProc && !backendProc.killed) {
      backendProc.kill('SIGTERM');
      backendProc = null;
    }
  };

  return {
    name: 'auto-start-fastapi-backend',
    apply: 'serve',
    async configureServer(server) {
      if (!fs.existsSync(UVICORN_BIN)) return;

      const alreadyRunning = await isPortListening(8000, '127.0.0.1');
      if (alreadyRunning) return;

      backendProc = spawn(
        UVICORN_BIN,
        ['app.main:app', '--host', '127.0.0.1', '--port', '8000'],
        {
          cwd: BACKEND_DIR,
          stdio: ['ignore', 'ignore', 'pipe'],
        }
      );

      backendProc.stderr?.on('data', (chunk) => {
        const text = chunk.toString().trim();
        if (text && !text.includes('INFO:')) {
          server.config.logger.warn(`[FastAPI] ${text}`);
        }
      });

      backendProc.on('error', (err) => {
        server.config.logger.warn(
          `Could not auto-start FastAPI backend: ${err.message}`
        );
        backendProc = null;
      });

      server.httpServer?.once('close', stopBackend);
      process.once('exit', stopBackend);
    },
  };
}

/**
 * Vite configuration for Bipin.dev frontend.
 * Proxies `/api` calls during local development to the FastAPI backend on port 8000.
 */
export default defineConfig({
  plugins: [react(), tailwindcss(), autoStartFastApiBackend()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
      },
    },
  },
});
