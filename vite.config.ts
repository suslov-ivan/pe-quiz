import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  base: loadEnv(mode, '.', 'PE_').PE_PUBLIC_BASE || '/',
  plugins: [react()],
}))
