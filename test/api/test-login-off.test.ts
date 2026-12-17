import { describe, it, expect } from 'vitest'
import { setup, fetch } from '@nuxt/test-utils/e2e'
import { useTestEnv } from './helpers'

useTestEnv()
delete process.env.ALLOW_ADMIN_TEST_LOGIN
await setup({ rootDir: process.cwd() })

describe('test login', () => {
  it('does not exist unless explicitly allowed', async () => {
    const response = await fetch('/api/admin/auth/iam/test-login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ email: 'admin@example.com' }),
    })
    expect(response.status).toBe(404)
  })
})
