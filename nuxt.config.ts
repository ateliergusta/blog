// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
    compatibilityDate: '2025-07-15',
    devtools: {enabled: true},
    srcDir: 'app/',  // ← Ajout obligatoire pour la structure app/
    css: ['~/assets/css/main.css'],
    modules: [
        '@nuxt/ui-pro',
        '@nuxt/fonts',
        '@nuxt/icon',
        '@nuxt/eslint',
        '@nuxt/image',
    ],
    future: {
        compatibilityVersion: 4,
    },
})