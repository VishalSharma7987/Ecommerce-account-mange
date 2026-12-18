import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { viteSingleFile } from 'vite-plugin-singlefile'

// Single-file build: dist/index.html opens by double-click, easy to send as a demo.
export default defineConfig({
  plugins: [react(), viteSingleFile()],
})
