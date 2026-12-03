import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    // Forward API calls to the (future) Express + MongoDB backend
    proxy: { '/api': 'http://localhost:5000' },
  },
});
