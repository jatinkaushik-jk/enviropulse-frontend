import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  server: {
    proxy: {
      '/server': 'http://localhost:3000' || 'http://localhost:5000',
    },
  },
  plugins: [react()],
})
