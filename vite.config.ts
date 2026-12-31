import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
// @ts-ignore plain JavaScript server module
import { createApi } from './server/api.js';

// Runs the committee/admin API inside the dev and preview servers, so one command starts everything.
const api = (): Plugin => ({
  name: 'icgcet-api',
  configureServer(server) {
    // Never let the dev server hand out the private data folder as a static file.
    server.middlewares.use((req, res, next) => {
      let url = req.url ?? '';
      try { url = decodeURIComponent(url); } catch { /* keep raw */ }
      if (url.toLowerCase().includes('server-data')) { res.statusCode = 404; res.end(); return; }
      next();
    });
    server.middlewares.use(createApi());
  },
  configurePreviewServer(server) { server.middlewares.use(createApi()); },
});

export default defineConfig(({ mode }) => ({
  server: { open: true, fs: { deny: ['.env', '.env.*', '*.{crt,pem}', '**/server-data/**'] }, watch: { ignored: ['**/server-data/**'] } },
  preview: { open: true },
  optimizeDeps: { entries: ['index.html'] },
  plugins: [react(), api(), ...(mode.startsWith('single') ? [viteSingleFile()] : [])],
  build: mode.startsWith('single') ? { outDir: `dist-${mode}` } : {},
}));
