import { describe, it, expect, beforeAll } from 'vitest'
import { setup, $fetch } from '@nuxt/test-utils/e2e'
import { loginAsAdmin, resetDatabase, useTestEnv, ADMIN } from './helpers'

useTestEnv()
await setup({ rootDir: process.cwd() })

describe('admin login', () => {
  beforeAll(resetDatabase)

  it('authenticates an address listed in ADMIN_EMAIL', async () => {
    const headers = await loginAsAdmin()
    expect(await $fetch('/api/admin/session', { headers })).toEqual({ authenticated: true, email: ADMIN })
  })

  it('accepts a second listed address', async () => {
    const headers = await loginAsAdmin('second@example.com')
    expect(await $fetch('/api/admin/session', { headers })).toMatchObject({ authenticated: true })
  })

  it('rejects an unlisted address', async () => {
    const headers = await loginAsAdmin('intruder@example.com')
    expect(await $fetch('/api/admin/session', { headers })).toEqual({ authenticated: false, email: null })
  })

  it('rejects a request without a session', async () => {
    expect(await $fetch('/api/admin/session')).toEqual({ authenticated: false, email: null })
  })
})
