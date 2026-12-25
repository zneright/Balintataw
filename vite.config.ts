import { createReadStream, statSync } from 'node:fs';
import { resolve, sep } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const AUDIO = resolve(__dirname, 'public/audio');
/** Vite lists public/ once, at start-up. Voices recorded after that would be answered with the app's HTML page, so they are read from disk. */
const freshVoices = (): Plugin => ({
  name: 'fresh-voices',
  configureServer(server) {
    server.middlewares.use('/audio', (req, res, next) => {
      const file = resolve(AUDIO, `.${decodeURIComponent((req.url ?? '/').split('?')[0])}`);
      if (!file.startsWith(AUDIO + sep) || !file.endsWith('.mp3')) return next();
      let size: number;
      try { size = statSync(file).size; } catch { return next(); }
      res.writeHead(200, { 'Content-Type': 'audio/mpeg', 'Content-Length': size, 'Cache-Control': 'no-cache' });
      if (req.method === 'HEAD') res.end(); else createReadStream(file).pipe(res);
    });
  },
});

export default defineConfig({
  plugins: [freshVoices(), react(), tailwindcss()],
  // New voice files must not reload the page while an episode is playing.
  server: { port: 5188, watch: { ignored: ['**/public/audio/**', '**/tools/**'] } },
});
