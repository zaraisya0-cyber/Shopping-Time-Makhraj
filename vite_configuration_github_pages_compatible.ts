import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path uses VITE_BASE_PATH when deploying to GitHub Pages (e.g. '/shopping-time-makhraj/')
// or './' so relative assets work seamlessly across any repository subpath or custom domain.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE_PATH || './',
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});