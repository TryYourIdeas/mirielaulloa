import { fetch } from '@nuxt/test-utils/e2e'
import { TEST_DATABASE_URL } from '../database'

export { resetDatabase, TEST_DATABASE_URL } from '../database'

export const ADMIN = 'admin@example.com'
/** Call before setup(): the spawned server inherits this environment. */
export function useTestEnv() {
  Object.assign(process.env, {
    DATABASE_URL: TEST_DATABASE_URL,
    ADMIN_EMAIL: ` ${ADMIN.toUpperCase()}, second@example.com`,
    ALLOW_ADMIN_TEST_LOGIN: 'true',
    TASKS_RUNNER_ENABLED: 'false',
    AWS_S3_BUCKET: '',
    AWS_S3_BASE_URL: '',
  })
}

export async function loginAsAdmin(email: string = ADMIN): Promise<{ cookie: string }> {
  const response = await fetch('/api/admin/auth/iam/test-login', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ email }),
  })
  const cookie = response.headers.getSetCookie().find((c) => c.startsWith('iam_session_admin='))
  if (!cookie) throw new Error(`Test login failed with status ${response.status}`)
  return { cookie: cookie.split(';')[0]! }
}
