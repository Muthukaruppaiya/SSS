import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/shanthi_social_service/',
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
})
