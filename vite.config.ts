import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In GitHub Codespaces the app is reached through a forwarded HTTPS port,
// so listen on all interfaces, don't try to open a browser inside the container,
// and point hot-reload at port 443.
const inCodespaces = !!process.env.CODESPACES;

// base: './' lets the built app run from any folder (e.g. a USB drive) via `npm run preview`.
export default defineConfig({
  base: './',
  plugins: [react()],
  build: { chunkSizeWarningLimit: 1000 },
  server: {
    port: 5173,
    host: inCodespaces ? '0.0.0.0' : '127.0.0.1',
    open: !inCodespaces,
    hmr: inCodespaces ? { clientPort: 443 } : undefined,
  },
  preview: {
    port: 4173,
    host: inCodespaces ? '0.0.0.0' : '127.0.0.1',
    open: !inCodespaces,
  },
});
