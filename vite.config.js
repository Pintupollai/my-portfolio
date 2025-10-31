import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// ⚠️ Yeh line bahut important hai (replace "portfolio3" with your repo name)
export default defineConfig({
  plugins: [react()],
  base: '/portfolio3/', // <-- Add this line
})
