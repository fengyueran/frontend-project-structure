import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
    },
  },
  css: {
    modules: {
      // 允许在 TS/JS 中通过 styles.productCard 访问 .product-card
      localsConvention: 'camelCaseOnly',
    },
  },
})
