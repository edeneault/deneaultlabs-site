import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Served at the root of https://deneaultlabs.com, so base stays "/".
export default defineConfig({
  plugins: [react()],
})
