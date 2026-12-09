import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Forward browser API calls to Express inside the Codespace, avoiding browser localhost/CORS issues.
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    proxy: {
      '/health': 'http://127.0.0.1:3000',
      '/news': 'http://127.0.0.1:3000',
      '/ingest': 'http://127.0.0.1:3000',
    },
  },
})
