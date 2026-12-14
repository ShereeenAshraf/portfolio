import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Project site on GitHub Pages: https://<user>.github.io/portfolio/
export default defineConfig({
  base: '/portfolio/',
  plugins: [react()],
})
