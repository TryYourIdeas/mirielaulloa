import { createServer } from 'node:net'
import { describe, it, expect, afterAll } from 'vitest'
import { setup, fetch } from '@nuxt/test-utils/e2e'
import { useTestEnv } from './helpers'

// A database that accepts the connection and never answers, like a host behind a dropping firewall.
const silent = createServer(() => {})
await new Promise<void>((resolve) => silent.listen(0, '127.0.0.1', resolve))
afterAll(() => { silent.close() })

useTestEnv()
process.env.DATABASE_URL = `postgres://postgres:postgres@127.0.0.1:${(silent.address() as { port: number }).port}/nothing`
await setup({ rootDir: process.cwd() })

describe('with a database that never answers', () => {
  it('gives up on the public article list instead of hanging', async () => {
    const response = await fetch('/api/articles', { signal: AbortSignal.timeout(12_000) })
    expect(response.status).toBe(500)
  }, 20_000)

  it('gives up on a signed-in admin request instead of hanging', async () => {
    const response = await fetch('/api/admin/session', { headers: { cookie: 'iam_session_admin=anything' }, signal: AbortSignal.timeout(25_000) })
    expect(response.status).toBe(500)
  }, 35_000)
})
