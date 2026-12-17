import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vitest/config'
import { defineVitestProject } from '@nuxt/test-utils/config'

export default defineConfig({
  test: {
    projects: [
      {
        test: {
          name: 'unit',
          include: ['test/unit/*.{test,spec}.ts'],
          environment: 'node',
        },
      },
      await defineVitestProject({
        test: {
          name: 'nuxt',
          include: ['test/nuxt/*.{test,spec}.ts'],
          environment: 'nuxt',
          environmentOptions: {
            nuxt: {
              rootDir: fileURLToPath(new URL('.', import.meta.url)),
              domEnvironment: 'happy-dom',
            },
          },
        },
      }),
      {
        test: {
          name: 'api',
          include: ['test/api/*.test.ts'],
          environment: 'node',
          testTimeout: 120000,
          hookTimeout: 240000,
          // Every file boots a real server against the same test database.
          fileParallelism: false,
        },
      },
    ],
    coverage: {
      enabled: true,
      provider: 'v8',
    },
  },
})
