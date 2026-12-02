import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig, loadEnv } from 'vite'

const repoRoot = fileURLToPath(new URL('../', import.meta.url))

export default defineConfig(({ mode }) => {
  const { API_PORT = '5000' } = loadEnv(mode, repoRoot, 'API_PORT')

  return {
    plugins: [vue()],
    server: {
      host: '127.0.0.1',
      strictPort: true,
      proxy: {
        '/api': `http://127.0.0.1:${API_PORT}`,
      },
    },
  }
})
