import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // GitHub Pages serves project sites under /<repo>/. The deploy workflow sets
  // VITE_BASE to /<repo>/; local dev/preview keeps the root base.
  base: process.env.VITE_BASE || '/',
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Design tokens + mixins available in every SCSS module.
        additionalData: `@use "@/styles/abstracts" as *;\n`,
      },
    },
  },
});
