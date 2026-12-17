import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Relative base './' works cleanly on GitHub Pages regardless of repository name
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: './',
})
