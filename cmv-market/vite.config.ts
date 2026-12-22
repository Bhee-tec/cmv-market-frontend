import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    hmr: {
      protocol: 'wss',
      host: 'supreme-capybara-q7pw574j755p39wv6-5173.app.github.dev',
      clientPort: 443,
    },
  },
})