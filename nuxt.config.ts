export default defineNuxtConfig({
  compatibilityDate: '2026-12-29',

  devtools: { enabled: false },

  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'rokaware',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: 'Technological solutions for real-world problems. Parent company of Netzo.',
        },
        { name: 'theme-color', content: '#ffffff' },
        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'rokaware' },
        { property: 'og:title', content: 'rokaware' },
        {
          property: 'og:description',
          content: 'Technological solutions for real-world problems. Parent company of Netzo.',
        },
        { property: 'og:url', content: 'https://rokaware.com' },
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:title', content: 'rokaware' },
        {
          name: 'twitter:description',
          content: 'Technological solutions for real-world problems.',
        },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: 'https://rokaware.com' },
        {
          rel: 'preload',
          href: '/fonts/Geist-Regular.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
        {
          rel: 'preload',
          href: '/fonts/Geist-Medium.woff2',
          as: 'font',
          type: 'font/woff2',
          crossorigin: '',
        },
      ],
    },
  },

  nitro: {
    prerender: {
      routes: ['/'],
    },
  },
})
