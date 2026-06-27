import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Sitio multipágina: index.html (home) + videos.html (portal).
export default defineConfig({
  root: '.',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        videos: resolve(__dirname, 'videos.html'),
      },
    },
  },
});
