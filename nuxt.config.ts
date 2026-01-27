export default defineNuxtConfig({
  // Fixes the "Sign In" button and refresh issues
  ssr: false, 

  modules: [
    'vuetify-nuxt-module',
    '@nuxtjs/strapi'
  ],

  strapi: {
    url: 'http://localhost:1337', // Ensure your Strapi is running on this port
    prefix: '/api',
    version: 'v4',
  },

  devtools: { enabled: true }
})