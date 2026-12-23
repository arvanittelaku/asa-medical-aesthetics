import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// base matches the GitHub Pages path: https://<user>.github.io/asa-medical-aesthetics/
export default defineConfig({
  base: '/asa-medical-aesthetics/',
  plugins: [react(), tailwindcss()],
})
