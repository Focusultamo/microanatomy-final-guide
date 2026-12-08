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
    name: 'direct-public-static',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const cleanPath = decodeURIComponent((req.url || '/').split('?')[0]);
        if (
          cleanPath.startsWith('/subjects/') ||
          cleanPath.startsWith('/icons/') ||
          cleanPath === '/manifest.json' ||
          cleanPath === '/sw.js'
        ) {
          const target = path.resolve(publicDir, '.' + cleanPath);
          if (
            target.startsWith(publicDir + path.sep) &&
            fs.existsSync(target) &&
            fs.statSync(target).isFile()
          ) {
            const ext = path.extname(target).toLowerCase();
            res.statusCode = 200;
            res.setHeader('Content-Type', MIME_MAP[ext] || 'application/octet-stream');
            res.setHeader('Cache-Control', 'no-cache');
            fs.createReadStream(target).pipe(res);
            return;
          }
        }
        next();
      });
    },
  };
}

function katexWoff2OnlyPlugin() {
  return {
    name: 'katex-woff2-only',
    enforce: 'pre',
    transform(code, id) {
      const cleanId = id.split('?')[0];
      if (cleanId.includes('katex') && cleanId.endsWith('.css')) {
        const trimmed = code
          .replace(/,url\([^)]+\.woff\)\s*format\("woff"\),url\([^)]+\.ttf\)\s*format\("truetype"\)/g, '')
          .replace(/font-display:\s*block/g, 'font-display:swap');
        return { code: trimmed, map: null };
      }
      return null;
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [directPublicStaticPlugin(), katexWoff2OnlyPlugin()],
  build: {
    target: 'es2022',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 1600,
  },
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
