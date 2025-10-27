import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react({
    babel: {
      plugins: ['@emotion']
    }
  })],
  resolve: {
    alias: {
      // eslint-disable-next-line no-undef
      '@/utils': path.resolve(__dirname, './src/shared/utils'),
      '@/modules': path.resolve(__dirname, './src/modules'),
      '@/domain': path.resolve(__dirname, './src/domain'),
    },
  },
})
