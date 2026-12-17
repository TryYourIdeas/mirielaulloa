import { describe, it, expect, beforeAll } from 'vitest'
import { setup, $fetch, fetch } from '@nuxt/test-utils/e2e'
import postgres from 'postgres'
import { loginAsAdmin, resetDatabase, useTestEnv, TEST_DATABASE_URL } from './helpers'

useTestEnv()
await setup({ rootDir: process.cwd() })

let headers: { cookie: string }
let id: string
const MISSING = '00000000-0000-0000-0000-000000000000'

async function call(method: string, path: string, body?: unknown, auth = true) {
  const response = await fetch(path, {
    method,
    headers: { ...(auth ? headers : {}), ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  })
  return { status: response.status, data: await response.json().catch(() => null) }
}

async function inDatabase<T>(run: (sql: postgres.Sql) => Promise<T>) {
  const sql = postgres(TEST_DATABASE_URL, { max: 1 })
  try { return await run(sql) }
  finally { await sql.end() }
}

describe('translation tasks', () => {
  const base = () => `/api/admin/articles/${id}/translations/en`
  const translation = { title: 'Hello', bodyHtml: '<p>World</p>', status: 'draft' }
  let taskId: string

  beforeAll(async () => {
    await resetDatabase()
    headers = await loginAsAdmin()
    id = (await $fetch<{ article: { id: string } }>('/api/admin/articles', {
      method: 'POST', headers, body: { title: 'Hola', slug: 'hola', bodyHtml: '<p>Mundo</p>' },
    })).article.id
  })

  it.each([
    ['GET', '/api/admin/tasks'],
    ['GET', '/api/admin/tasks/events'],
    ['DELETE', `/api/admin/tasks/${MISSING}`],
    ['POST', `/api/admin/tasks/${MISSING}/retry`],
    ['POST', `/api/admin/articles/${MISSING}/translations/en/suggest`],
  ])('%s %s needs a session', async (method, path) => {
    expect((await call(method, path, undefined, false)).status).toBe(401)
  })

  it('queues one draft per language and locks that language', async () => {
    const queued = await call('POST', `${base()}/suggest`)
    expect(queued.status).toBe(202)
    taskId = queued.data.taskId

    const again = await call('POST', `${base()}/suggest?replace=true`)
    expect(again.status).toBe(409)
    expect(again.data.data.status).toBe('pending')

    expect((await call('PUT', base(), translation)).status).toBe(409)
    expect((await call('PUT', `/api/admin/articles/${id}/translations/pt`, translation)).status).toBe(200)

    const { data } = await call('GET', `/api/admin/tasks?refId=${id}`)
    expect(data.tasks).toHaveLength(1)
    expect(data.tasks[0]).toMatchObject({ id: taskId, refKey: 'en', status: 'pending' })
  })

  it('refuses to retry or dismiss a task that has not finished', async () => {
    expect((await call('POST', `/api/admin/tasks/${taskId}/retry`)).status).toBe(409)
    expect((await call('DELETE', `/api/admin/tasks/${taskId}`)).status).toBe(409)
    expect((await call('DELETE', '/api/admin/tasks/not-a-uuid')).status).toBe(404)
  })

  it('retries a failed task', async () => {
    await inDatabase((sql) => sql`update background_tasks set status = 'failed', error = 'x' where id = ${taskId}`)
    expect((await call('POST', `/api/admin/tasks/${taskId}/retry`)).status).toBe(200)
  })

  it('asks before replacing a draft awaiting review, and closes it when the translation is saved', async () => {
    await inDatabase((sql) => sql`update background_tasks set status = 'succeeded' where id = ${taskId}`)
    const refused = await call('POST', `${base()}/suggest`)
    expect(refused.status).toBe(409)
    expect(refused.data.data.status).toBe('succeeded')

    expect((await call('POST', `${base()}/suggest?replace=true`)).status).toBe(202)
    await inDatabase((sql) => sql`update background_tasks set status = 'succeeded'`)
    expect((await call('PUT', base(), translation)).status).toBe(200)
    expect((await call('GET', `/api/admin/tasks?refId=${id}`)).data.tasks).toEqual([])
  })

  it('drops the tasks with the article', async () => {
    await call('POST', `/api/admin/articles/${id}/translations/pt/suggest`)
    await call('DELETE', `/api/admin/articles/${id}`)
    const rows = await inDatabase((sql) => sql`select 1 from background_tasks where ref_id = ${id}`)
    expect(rows).toHaveLength(0)
  })
})
