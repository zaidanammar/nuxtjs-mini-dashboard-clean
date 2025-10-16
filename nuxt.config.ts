import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@nuxt/ui', '@nuxt/test-utils', '@nuxt/image', '@nuxt/eslint'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      titleTemplate: '%s - BookingToGo Dashboard',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },
})
