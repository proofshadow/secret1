import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset paths so the site works from a domain root or a subfolder
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
});
