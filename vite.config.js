import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Using relative base './' allows seamless deployment on both
// root domains (Vercel) and subpaths (GitHub Pages project sites).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    assetsInlineLimit: 4096,
  },
});
