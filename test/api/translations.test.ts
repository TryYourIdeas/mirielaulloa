import { describe, it, expect, beforeAll } from 'vitest'
import { setup, $fetch, fetch } from '@nuxt/test-utils/e2e'
import postgres from 'postgres'
import { loginAsAdmin, resetDatabase, useTestEnv, TEST_DATABASE_URL } from './helpers'

useTestEnv()
await setup({ rootDir: process.cwd() })

let headers: { cookie: string }
let id: string
const value = { title: 'Hello', bodyHtml: '<p>World</p>', status: 'published' }

const send = (method: string, path: string, body?: unknown, auth = true) => fetch(path, {
  method,
  headers: { ...(auth ? headers : {}), ...(body ? { 'content-type': 'application/json' } : {}) },
  body: body ? JSON.stringify(body) : undefined,
})

describe('translation API', () => {
  beforeAll(async () => {
    await resetDatabase()
    headers = await loginAsAdmin()
    id = (await $fetch<{ article: { id: string } }>('/api/admin/articles', {
      method: 'POST', headers, body: { title: 'Hola', slug: 'hola', bodyHtml: '<p>Mundo</p>' },
    })).article.id
  })

  const base = () => `/api/admin/articles/${id}/translations`

  it('needs a session', async () => {
    expect((await send('GET', base(), undefined, false)).status).toBe(401)
    expect((await send('PUT', `${base()}/en`, value, false)).status).toBe(401)
    expect((await send('DELETE', `${base()}/en`, undefined, false)).status).toBe(401)
  })

  it('keeps one translation per language', async () => {
    await send('PUT', `${base()}/en`, value)
    await send('PUT', `${base()}/en`, { ...value, title: 'Hello again' })
    const { translations } = await $fetch<{ translations: { locale: string, title: string, bodyHtml: string }[] }>(base(), { headers })
    expect(translations).toHaveLength(1)
    expect(translations[0]).toMatchObject({ locale: 'en', title: 'Hello again' })
    expect(translations[0]!.bodyHtml).toContain('<p>World</p>')
  })

  it.each(['es', 'fr'])('refuses the language %s', async (locale) => {
    expect((await send('PUT', `${base()}/${locale}`, value)).status).toBe(400)
  })

  it('refuses an empty translation and an unknown article', async () => {
    expect((await send('PUT', `${base()}/pt`, { title: 'x', bodyHtml: '<p><br></p>' })).status).toBe(400)
    expect((await send('PUT', '/api/admin/articles/00000000-0000-0000-0000-000000000000/translations/pt', value)).status).toBe(404)
  })

  it('deletes a translation, and all of them with the article', async () => {
    await send('PUT', `${base()}/pt`, value)
    expect((await send('DELETE', `${base()}/pt`)).status).toBe(200)
    expect((await send('DELETE', `${base()}/pt`)).status).toBe(404)

    await send('DELETE', `/api/admin/articles/${id}`)
    const sql = postgres(TEST_DATABASE_URL, { max: 1 })
    expect(await sql`select 1 from article_translations`).toHaveLength(0)
    await sql.end()
  })
})
