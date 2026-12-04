import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(__dirname, 'public');

const MIME_MAP = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.md': 'text/markdown; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
};

function directPublicStaticPlugin() {
  return {
    name: 'direct-public-static-with-log',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanPath = decodeURIComponent((req.url || '/').split('?')[0]);
        if (
          cleanPath.startsWith('/content/') ||
          cleanPath.startsWith('/images/') ||
          cleanPath.startsWith('/icons/') ||
          cleanPath === '/manifest.json' ||
          cleanPath === '/sw.js'
        ) {
          const target = path.resolve(publicDir, '.' + cleanPath);
          if (target.startsWith(publicDir + path.sep) && fs.existsSync(target) && fs.statSync(target).isFile()) {
            const ext = path.extname(target).toLowerCase();
            res.statusCode = 200;
            res.setHeader('Content-Type', MIME_MAP[ext] || 'application/octet-stream');
            res.setHeader('Cache-Control', 'no-cache');
            console.log(`[vite-static] 200 ${req.method} ${cleanPath} (host=${req.headers.host})`);
            fs.createReadStream(target).pipe(res);
            return;
          }
          console.log(`[vite-static] MISS ${req.method} ${cleanPath} -> next()`);
        }
        res.on('finish', () => {
          if (res.statusCode >= 400) {
            console.log(`[vite-http] ${res.statusCode} ${req.method} ${req.url} (host=${req.headers.host})`);
          }
        });
        next();
      });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [directPublicStaticPlugin()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
    fs: {
      strict: false,
      allow: ['/home/antigravity/microanatomy_final'],
    },
  },
  preview: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
});
