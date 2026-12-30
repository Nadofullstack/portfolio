import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
  server: {
    // En local, les appels à /api sont envoyés au backend (port 3001)
    proxy: {
      '/api': 'http://localhost:3001',
    },
  },
})
