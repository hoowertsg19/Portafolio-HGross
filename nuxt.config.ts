import tailwindcss from '@tailwindcss/vite'

const siteUrl = process.env.NUXT_PUBLIC_SITE_URL || 'https://portafolio-h-gross.vercel.app'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: true },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },

  modules: [
    '@vueuse/nuxt',
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxtjs/sitemap',
    '@nuxt/image',
    '@nuxt/fonts',
  ],

  image: {
    quality: 82,
    format: ['avif', 'webp'],
  },

  fonts: {
    defaults: {
      preload: true,
      weights: [400, 500, 600, 700],
    },
  },

  site: {
    url: siteUrl,
    name: 'Hoowerts Gross — Fullstack Developer',
  },

  sitemap: {
    xslColumns: [
      { label: 'URL', width: '65%' },
      { label: 'Last Modified', width: '25%' },
    ],
    urls: [
      'andreas-joyas',
      'uam-connect',
      'sistemapos-erp',
      'systech-uam',
    ].map(slug => ({ loc: `/projets/${slug}`, _i18nTransform: true })),
  },

  i18n: {
    baseUrl: siteUrl,
    locales: [
      { code: 'es', file: 'es.json', name: 'Español', language: 'es-ES' },
      { code: 'en', file: 'en.json', name: 'English', language: 'en-US' },
    ],
    defaultLocale: 'es',
    langDir: 'locales',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_locale',
      cookieSecure: true,
      alwaysRedirect: false,
      fallbackLocale: 'es',
    },
  },

  css: ['~/assets/css/main.css'],

  typescript: {
    strict: true,
  },

  runtimeConfig: {
    resendApiKey: process.env.RESEND_API_KEY || '',
    contactFromEmail: process.env.CONTACT_FROM_EMAIL || '',
    contactToEmail: process.env.CONTACT_TO_EMAIL || 'howerts19@gmail.com',
    public: {
      siteUrl,
    },
  },

  components: [
    { path: '~/components', pathPrefix: false },
    { path: '~/components/ui', prefix: '' },
    { path: '~/components/home', prefix: 'Home' },
    { path: '~/components/project', prefix: 'Project' },
    { path: '~/components/icons', prefix: 'Icons' },
  ],

  imports: {
    dirs: ['composables/**', 'stores/**', 'types/**'],
  },

  nitro: {
    routeRules: {
      // Static assets — cache 1 year (immutable, hashed filenames)
      '/_nuxt/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      // Images and fonts — cache 1 year
      '/images/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/_ipx/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      '/fonts/**': { headers: { 'cache-control': 'public, max-age=31536000, immutable' } },
      // HTML pages — revalidate every hour
      '/**': { headers: { 'cache-control': 'public, max-age=3600, must-revalidate' } },
    },
  },

  app: {
    viewTransition: false,
    head: {
      meta: [
        { name: 'author', content: 'Hoowerts Gross' },
        { name: 'theme-color', content: '#050505' },
      ],
      script: [
        {
          innerHTML: `(function(){try{var h=document.documentElement;h.classList.add('app-loading');h.style.opacity='0';var m=document.cookie.match(/(?:^|;\\s*)theme=(dark|light)/);var d=m?m[1]==='dark':window.matchMedia('(prefers-color-scheme:dark)').matches;if(d)h.classList.add('dark')}catch(e){}})()`,
          type: 'text/javascript',
          tagPosition: 'head',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
        // Critical fonts: preloaded locally (no external RTT)
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/ClashDisplay-Bold.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/Satoshi-Regular.woff2', crossorigin: '' },
        { rel: 'preload', as: 'font', type: 'font/woff2', href: '/fonts/Satoshi-Medium.woff2', crossorigin: '' },
        // JetBrains Mono is self-hosted by @nuxt/fonts (used for monospace UI accents)
      ],
    },
  },
})
