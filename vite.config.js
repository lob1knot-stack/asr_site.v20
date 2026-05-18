import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Default keeps the GitHub Pages deploy working; Docker build overrides via VITE_BASE.
  base: process.env.VITE_BASE || '/leasing/',
})
