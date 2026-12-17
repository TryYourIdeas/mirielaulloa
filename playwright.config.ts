import { fileURLToPath } from 'node:url'
import { defineConfig, devices } from '@playwright/test'
import type { ConfigOptions } from '@nuxt/test-utils/playwright'
import { TEST_DATABASE_URL } from './test/database'

// Read by the app the tests start: a throwaway database, the test login and a fake AI server.
Object.assign(process.env, {
  DATABASE_URL: TEST_DATABASE_URL,
  ADMIN_EMAIL: 'admin@example.com',
  ALLOW_ADMIN_TEST_LOGIN: 'true',
  ANTHROPIC_API_KEY: 'test-key',
  ANTHROPIC_BASE_URL: 'http://127.0.0.1:4599',
  TASKS_POLL_INTERVAL_MS: '500',
})

export default defineConfig<ConfigOptions>({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    trace: 'on-first-retry',
    nuxt: {
      rootDir: fileURLToPath(new URL('.', import.meta.url)),
    },
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
})
