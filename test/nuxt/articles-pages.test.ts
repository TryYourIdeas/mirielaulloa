import { describe, it, expect } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import { createError, getQuery } from 'h3'
import ListPage from '~/pages/articles/index.vue'

let fail = false
registerEndpoint('/api/articles', (event) => {
  if (fail) throw createError({ statusCode: 500 })
  const all = [
    { slug: 'mapa', title: 'Mapa', description: null, image: null, category: 'gis', publishedAt: '2026-12-01T00:00:00Z' },
    { slug: 'roca', title: 'Roca', description: null, image: null, category: 'geology', publishedAt: '2026-11-01T00:00:00Z' },
  ]
  const { category } = getQuery(event)
  return { articles: category ? all.filter((a) => a.category === category) : all }
})

describe('articles list page', () => {
  it('filters with the category buttons', async () => {
    const page = await mountSuspended(ListPage, { route: '/articles' })
    expect(page.text()).toContain('Roca')

    const chip = page.get('[data-category="gis"]')
    expect(chip.attributes('href')).toBe('/articles?category=gis')
    await useRouter().push(chip.attributes('href')!)
    await flushPromises()
    await new Promise((resolve) => setTimeout(resolve, 100))

    expect(page.text()).toContain('Mapa')
    expect(page.text()).not.toContain('Roca')
  })

  it('explains when the articles cannot be loaded', async () => {
    fail = true
    const page = await mountSuspended(ListPage, { route: '/articles?category=ai' })
    await flushPromises()
    expect(page.text()).toMatch(/The articles could not be loaded|No se pudieron cargar los artículos/)
  })
})
