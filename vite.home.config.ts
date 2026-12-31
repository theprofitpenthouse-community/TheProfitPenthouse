import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Builds only the homepage and the Inner Circle page → /dist-home (the other live pages keep their own files).
export default defineConfig({
  base: './',
  publicDir: false,
  plugins: [react()],
  build: { outDir: 'dist-home', rollupOptions: { input: { index: resolve(__dirname, 'index.html'), 'inner-circle': resolve(__dirname, 'inner-circle.html') } } },
})
