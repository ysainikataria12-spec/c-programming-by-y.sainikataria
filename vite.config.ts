import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configured with relative base './' for one-click GitHub Pages static deployment
export default defineConfig({
  base: './',
  plugins: [react()],
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
  },
});
