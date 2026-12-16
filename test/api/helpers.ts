import { fetch } from '@nuxt/test-utils/e2e'
import postgres from 'postgres'

export const ADMIN = 'admin@example.com'
const SERVER_URL = process.env.TEST_DATABASE_SERVER_URL || 'postgres://postgres:postgres@localhost:5435'
const TEST_DB = 'mirielaulloa_test'
export const TEST_DATABASE_URL = `${SERVER_URL}/${TEST_DB}`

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

/** Creates the test database if needed and empties it. */
export async function resetDatabase() {
  const server = postgres(`${SERVER_URL}/postgres`, { max: 1 })
  const found = await server`select 1 from pg_database where datname = ${TEST_DB}`
  if (!found.length) await server.unsafe(`create database ${TEST_DB}`)
  await server.end()

  const sql = postgres(TEST_DATABASE_URL, { max: 1, onnotice: () => {} })
  const tables = await sql<{ tablename: string }[]>`select tablename from pg_tables where schemaname = 'public'`
  for (const { tablename } of tables) await sql.unsafe(`truncate table "${tablename}" cascade`)
  await sql.end()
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
