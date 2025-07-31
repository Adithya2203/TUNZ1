import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/vibe-music/',
  build: {
    chunkSizeWarningLimit: 1000 // increases warning threshold from 500kB to 1000kB
  }
})
