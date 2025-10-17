import tailwindcss from '@tailwindcss/vite'

console.log('📦 Nuxt config loaded from:', import.meta.url)

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  ssr: true,

  modules: ['@nuxt/ui', '@nuxt/test-utils', '@nuxt/image', '@nuxt/eslint', '@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      titleTemplate: '%s - BookingToGo Dashboard',
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'robots', content: 'index, follow' },
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      ],
      link: [{ rel: 'icon', type: 'image/png', href: '/favicon.ico' }],
    },
  },

  vite: {
    plugins: [tailwindcss()],
  },

  runtimeConfig: {
    public: {
      apiBaseUrl: process.env.NUXT_PUBLIC_API_BASE_URL,
    },
  },
})
