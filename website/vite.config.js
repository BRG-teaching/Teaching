import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import { resolve } from 'node:path';

export default defineConfig({
  base: './',
  publicDir: '../CAS/website',
  plugins: [vue()],
  // Each deploy gets a new stamp, so browsers reload changed logos instead of showing a cached one.
  define: { __BUILD__: JSON.stringify(Date.now().toString(36)) },
  build: {
    outDir: '../docs/CAS/website',
    emptyOutDir: false,
    rollupOptions: {
      input: {
        index: resolve(import.meta.dirname, 'index.html'),
        library: resolve(import.meta.dirname, 'library.html'),
      },
    },
  },
});
