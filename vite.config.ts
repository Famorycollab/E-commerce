// Fichier vite.config.ts : module de l'application E-Commerce React (3LIG ISG-Sousse)
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'canonicalize-localhost',
        configureServer(server) {
          server.middlewares.use((req, res, next) => {
            const [hostname, port] = (req.headers.host ?? '').toLowerCase().split(':');
            if (hostname === 'localhost' && port === '5173') {
              res.statusCode = 308;
              res.setHeader('Location', `http://127.0.0.1:5173${req.url ?? '/'}`);
              res.end();
              return;
            }
            next();
          });
        },
      },
      // Assure que les images dans src/assets sont copiées dans dist/ lors du build
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(import.meta.dirname, 'dist');
          const srcAssets = path.resolve(import.meta.dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, { recursive: true, force: true });
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
    server: {
      host: '127.0.0.1',
      port: 5173,
      strictPort: true,
      open: 'http://127.0.0.1:5173/',
      // Proxy transparent vers le serveur Express si lancé en full-stack
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
        },
      },
    },
  };
});
