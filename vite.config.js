import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // Rutas relativas: la web funciona igual aunque cambie el nombre del repo
  base: './',
})
