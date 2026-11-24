// Website PT Arunika Pelita Nusantara
// Nuxt 3 + Tailwind CSS + i18n (English default, Indonesian via toggle, no URL prefix) + dark mode.
export default defineNuxtConfig({
  compatibilityDate: '2025-07-01',
  devtools: { enabled: false },

  // URL lama berbahasa Indonesia diarahkan permanen ke URL Inggris yang baru
  routeRules: {
    '/tentang': { redirect: { to: '/about', statusCode: 301 } },
    '/divisi': { redirect: { to: '/divisions', statusCode: 301 } },
    '/produk': { redirect: { to: '/products', statusCode: 301 } },
    '/kontak': { redirect: { to: '/contact', statusCode: 301 } },
    '/privasi': { redirect: { to: '/privacy', statusCode: 301 } },
    '/ketentuan': { redirect: { to: '/terms', statusCode: 301 } }
  },

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxtjs/color-mode',
    '@nuxtjs/i18n'
  ],

  app: {
    head: {
      title: 'PT Arunika Pelita Nusantara',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content:
            'PT Arunika Pelita Nusantara is an Indonesian digital technology company. One of its product divisions is Sketch Dev Studio, a mobile game studio.'
        }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600;9..144,700&family=Inter:wght@400;500;600;700&display=swap'
        }
      ]
    }
  },

  colorMode: {
    classSuffix: '',
    preference: 'system',
    fallback: 'light',
    storageKey: 'arunika-color-mode'
  },

  i18n: {
    defaultLocale: 'en',
    strategy: 'no_prefix',
    langDir: 'locales',
    lazy: true,
    locales: [
      { code: 'en', language: 'en-US', name: 'English', file: 'en.json' },
      { code: 'id', language: 'id-ID', name: 'Bahasa Indonesia', file: 'id.json' }
    ],
    detectBrowserLanguage: false
  },

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: '~/tailwind.config.js'
  }
})
