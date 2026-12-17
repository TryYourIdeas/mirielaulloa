import { describe, it, expect } from 'vitest'
import { setup, fetch } from '@nuxt/test-utils/e2e'
import { useTestEnv } from './helpers'

useTestEnv()
process.env.DATABASE_URL = 'postgres://postgres:postgres@127.0.0.1:1/nothing'
await setup({ rootDir: process.cwd() })

describe('with the database unreachable', () => {
  it('still serves the home page, server-rendered', async () => {
    const response = await fetch('/')
    expect(response.status).toBe(200)
    expect(await response.text()).toContain('Miriela Ulloa')
  })

  it('fails on the server side for a signed-in request, rather than letting it through', async () => {
    const response = await fetch('/api/admin/session', { headers: { cookie: 'iam_session_admin=anything' } })
    expect(response.status).toBe(500)
  })
})
