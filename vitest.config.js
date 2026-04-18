import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { defineConfig as defineViteConfig } from 'vite'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig({
  ...defineViteConfig({
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@components': path.resolve(__dirname, './src/display/components'),
        '@pages': path.resolve(__dirname, './src/display/pages'),
        '@assets': path.resolve(__dirname, './src/assets'),
        '@locales': path.resolve(__dirname, './src/locales'),
        '@cfg': path.resolve(__dirname, './src/cfg'),
        '@data': path.resolve(__dirname, './src/data')
      }
    }
  }),
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    exclude: [
      '**/node_modules/**',
      '**/dist/**',
      '**/e2e/**',
      '**/.{idea,git,cache,output,temp}/**'
    ],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      exclude: [
        'node_modules/',
        'src/test/',
        'e2e/',
        '**/*.d.ts',
        '**/*.config.js',
        '**/*.config.ts'
      ]
    }
  }
})