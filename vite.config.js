import { defineConfig } from 'vite';

export default defineConfig({
  // Basic configuration for a vanilla JS project
  base: './',
  server: {
    open: true, // Automatically open the browser on server start
  },
  build: {
    outDir: 'dist',
  },
});
