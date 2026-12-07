import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' lets the built app run from any folder (e.g. a USB drive) via `npm run preview`.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1000 },
  server: { port: 5173, host: '127.0.0.1' },
  preview: { port: 4173, host: '127.0.0.1' },
});
