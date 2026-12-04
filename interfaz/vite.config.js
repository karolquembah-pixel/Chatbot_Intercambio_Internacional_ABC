import { existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Solo en desarrollo: atiende /api/chat con la misma función que usa Vercel.
const apiLocal = {
  name: 'api-local',
  configureServer(server) {
    const env = fileURLToPath(new URL('../.env', import.meta.url))
    if (existsSync(env)) process.loadEnvFile(env)
    server.middlewares.use('/api/chat', async (req, res, next) => {
      try {
        const { default: handler } = await import('../api/chat.js')
        await handler(req, res)
      } catch (error) {
        next(error)
      }
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), apiLocal],
})
