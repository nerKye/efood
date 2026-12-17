import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// base com o nome do repositório, porque o site fica em nerkye.github.io/efood/
export default defineConfig({
  plugins: [react()],
  base: '/efood/'
})
