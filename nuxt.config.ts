// https://nuxt.com/docs/api/configuration/nuxt-config
import { fileURLToPath } from 'node:url'
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/a11y',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@comark/nuxt',
    '@nuxtjs/leaflet',
    '@nuxtjs/seo',
    '@pinia/nuxt',
    '@vueuse/nuxt',
    ['nuxt-iam-client', {
      instances: [{
        instanceId: 'admin',
        // Empty on purpose: anything written here is copied into .output. The server reads
        // NUXT_IAM_URL, NUXT_IAM_APP_ID and NUXT_IAM_APP_SECRET when it starts.
        iam: { url: '', appId: '', appSecret: '' },
        routePrefix: '/api/admin/auth/iam',
        composableAlias: 'useIamAuth',
        authenticatedPath: '/admin/authenticated',
        afterLoginPath: '/admin/authenticated',
        notAuthenticatedPath: '/admin/not-authenticated',
        afterLogoutPath: '/admin/login',
      }],
    }],
  ],
  hooks: {
    // Replaced by server/plugins/iam-migrate.ts, which only runs on paths that need the database.
    'nitro:config'(config) {
      config.plugins = (config.plugins ?? []).filter((plugin) => !/nuxt-iam-client[\\/]src[\\/]runtime[\\/]server[\\/]plugins[\\/]migrate/.test(String(plugin)))
    },
  },
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  css: ['~/assets/css/main.css'],
  vite: {
    plugins: [tailwindcss()],
  },
  site: {
    name: 'Miriela Ulloa',
  },
  robots: {
    disallow: ['/admin', '/api/'],
  },
  sitemap: {
    exclude: ['/admin/**'],
  },
  nitro: {
    // Lets scripts/check-output-secrets.sh build elsewhere; unset for normal builds.
    ...(process.env.BUILD_OUTPUT_DIR ? { output: { dir: process.env.BUILD_OUTPUT_DIR } } : {}),
    serverAssets: [
      { baseName: 'migrations', dir: fileURLToPath(new URL('./server/db/migrations', import.meta.url)) },
    ],
  },
  runtimeConfig: {
    contactApiEndpoint: '',
    contactApiKey: '',
  },
})
