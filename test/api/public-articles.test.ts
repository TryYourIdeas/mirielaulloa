import { describe, it, expect, beforeAll } from 'vitest'
import { setup, $fetch, fetch } from '@nuxt/test-utils/e2e'
import postgres from 'postgres'
import { loginAsAdmin, resetDatabase, useTestEnv, TEST_DATABASE_URL } from './helpers'

useTestEnv()
await setup({ rootDir: process.cwd() })

type List = { articles: { slug: string, title: string }[] }
type One = { title: string, bodyHtml: string }

describe('public article API', () => {
  beforeAll(async () => {
    await resetDatabase()
    const headers = await loginAsAdmin()
    const create = async (slug: string, extra: Record<string, unknown> = {}) =>
      (await $fetch<{ article: { id: string } }>('/api/admin/articles', {
        method: 'POST',
        headers,
        body: { title: `Título ${slug}`, slug, bodyHtml: '<p>Hola &lt;b&gt;mundo&lt;/b&gt;</p>', status: 'published', ...extra },
      })).article.id

    const first = await create('primero', { category: 'gis' })
    const second = await create('segundo')
    await create('borrador', { status: 'draft' })

    const sql = postgres(TEST_DATABASE_URL, { max: 1 })
    await sql`insert into article_translations (article_id, locale, title, body, status) values (${first}, 'en', 'First', 'Hello', 'published')`
    await sql`insert into article_translations (article_id, locale, title, body, status) values (${second}, 'en', 'Second draft', 'Hello', 'draft')`
    await sql.end()
  })

  it('lists only published articles, newest first', async () => {
    const { articles } = await $fetch<List>('/api/articles')
    expect(articles.map((a) => a.slug)).toEqual(['segundo', 'primero'])
  })

  it('uses a published translation and otherwise Spanish', async () => {
    const { articles } = await $fetch<List>('/api/articles?lang=en')
    expect(articles.map((a) => a.title)).toEqual(['Título segundo', 'First'])
    expect((await $fetch<One>('/api/articles/primero?lang=en')).title).toBe('First')
    expect((await $fetch<One>('/api/articles/segundo?lang=en')).title).toBe('Título segundo')
    expect((await $fetch<One>('/api/articles/primero?lang=pt')).title).toBe('Título primero')
  })

  it('filters by category and ignores unknown parameters', async () => {
    expect((await $fetch<List>('/api/articles?category=gis')).articles.map((a) => a.slug)).toEqual(['primero'])
    expect((await $fetch<List>('/api/articles?category=zzz&lang=fr')).articles).toHaveLength(2)
  })

  it('hides drafts and unknown slugs', async () => {
    expect((await fetch('/api/articles/borrador')).status).toBe(404)
    expect((await fetch('/api/articles/nada')).status).toBe(404)
  })

  it('shows markup typed as text as text', async () => {
    const { bodyHtml } = await $fetch<One>('/api/articles/segundo')
    expect(bodyHtml).not.toContain('<b>')
    expect(bodyHtml).toContain('&lt;b&gt;')
  })

  it('renders the pages on the server', async () => {
    const list = await (await fetch('/articles', { headers: { accept: 'text/html' } })).text()
    expect(list).toContain('Título segundo')
    expect(list).not.toContain('Título borrador')
    const one = await (await fetch('/articles/primero', { headers: { cookie: 'mus-lang=en' } })).text()
    expect(one).toContain('First')
    expect((await fetch('/articles/borrador')).status).toBe(404)
  })
})
