import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the production build works at a domain root, in a GitHub
// Pages project sub-path (https://<user>.github.io/<repo>/), or on a CDN.
export default defineConfig({
  base: './',
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  preview: {
    host: true,
    port: 4173,
  },
})
