import { defineConfig } from 'vitest/config'
import { defineVitestProject } from '@nuxt/test-utils/config'
import path from 'node:path'

export default defineConfig({
  resolve: {
    alias: {
      '~': path.resolve(__dirname, './app'),
      '@': path.resolve(__dirname, './app'),
    },
  },

  test: {
    globals: true,
    environment: 'node',
    include: ['app/__tests__/**/*.{test,spec}.ts'],
  },
})
