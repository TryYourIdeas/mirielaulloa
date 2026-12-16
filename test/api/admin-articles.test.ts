import { describe, it, expect, beforeAll } from 'vitest'
import { setup, $fetch, fetch } from '@nuxt/test-utils/e2e'
import { loginAsAdmin, resetDatabase, useTestEnv } from './helpers'

useTestEnv()
await setup({ rootDir: process.cwd() })

const input = { title: 'Litio', slug: 'litio', bodyHtml: '<p>Texto <strong>fuerte</strong></p>', category: 'gis' }
const MISSING = '00000000-0000-0000-0000-000000000000'

let headers: { cookie: string }

async function call(method: string, path: string, body?: unknown, auth = true) {
  const response = await fetch(path, {
    method,
    headers: { ...(auth ? headers : {}), ...(body ? { 'content-type': 'application/json' } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  })
  return { status: response.status, data: await response.json().catch(() => null) }
}

function upload(bytes: number, type: string) {
  const form = new FormData()
  form.append('file', new Blob([new Uint8Array(bytes)], { type }), 'f')
  return fetch('/api/admin/articles/upload-image', { method: 'POST', headers, body: form })
}

describe('admin article API', () => {
  beforeAll(async () => {
    await resetDatabase()
    headers = await loginAsAdmin()
  })

  it.each([
    ['GET', '/api/admin/articles'],
    ['POST', '/api/admin/articles'],
    ['GET', `/api/admin/articles/${MISSING}`],
    ['PATCH', `/api/admin/articles/${MISSING}`],
    ['DELETE', `/api/admin/articles/${MISSING}`],
    ['POST', '/api/admin/articles/upload-image'],
  ])('%s %s needs a session', async (method, path) => {
    expect((await call(method, path, undefined, false)).status).toBe(401)
  })

  it('creates, reads, updates and deletes', async () => {
    const created = await $fetch<{ article: { id: string } }>('/api/admin/articles', { method: 'POST', headers, body: input })
    const path = `/api/admin/articles/${created.article.id}`

    const read = await $fetch<Record<string, string>>(path, { headers })
    expect(read).toMatchObject({ title: 'Litio', slug: 'litio', category: 'gis', status: 'draft' })
    expect(read.bodyHtml).toContain('<strong>fuerte</strong>')

    expect((await call('PATCH', path, { ...input, title: 'Cobre' })).status).toBe(200)
    const list = await $fetch<{ articles: { title: string }[] }>('/api/admin/articles', { headers })
    expect(list.articles.map((a) => a.title)).toEqual(['Cobre'])

    expect((await call('DELETE', path)).status).toBe(200)
    expect((await call('GET', path)).status).toBe(404)
  })

  it('sets the publication date once and keeps it', async () => {
    const created = await $fetch<{ article: { id: string } }>('/api/admin/articles', { method: 'POST', headers, body: { ...input, slug: 'fecha' } })
    const path = `/api/admin/articles/${created.article.id}`
    const publishedAt = async () => (await $fetch<{ publishedAt: string | null }>(path, { headers })).publishedAt

    expect(await publishedAt()).toBeNull()
    await call('PATCH', path, { ...input, slug: 'fecha', status: 'published' })
    const first = await publishedAt()
    expect(first).toBeTruthy()
    await call('PATCH', path, { ...input, slug: 'fecha', status: 'draft' })
    await call('PATCH', path, { ...input, slug: 'fecha', status: 'published' })
    expect(await publishedAt()).toBe(first)
  })

  it('refuses a repeated slug with 409 and bad input with 400', async () => {
    await call('POST', '/api/admin/articles', { ...input, slug: 'repetido' })
    const repeated = await call('POST', '/api/admin/articles', { ...input, slug: 'repetido' })
    expect(repeated.status).toBe(409)
    expect(repeated.data.data.message).toBe('Ese slug ya está en uso')
    expect((await call('POST', '/api/admin/articles', { title: 'x' })).status).toBe(400)
  })

  it.each([MISSING, 'not-a-uuid'])('answers 404 for id %s', async (id) => {
    expect((await call('GET', `/api/admin/articles/${id}`)).status).toBe(404)
    expect((await call('PATCH', `/api/admin/articles/${id}`, input)).status).toBe(404)
    expect((await call('DELETE', `/api/admin/articles/${id}`)).status).toBe(404)
  })

  it('checks uploads before touching S3', async () => {
    expect((await upload(10, 'text/plain')).status).toBe(422)
    expect((await upload(5 * 1024 * 1024 + 1, 'image/png')).status).toBe(413)
    const unconfigured = await upload(10, 'image/png')
    expect(unconfigured.status).toBe(500)
    expect((await unconfigured.json()).data.message).toBe('La subida de imágenes no está configurada')
  })
})
