import { describe, it, expect, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import { createError } from 'h3'
import ListPage from '~/pages/admin/articles/index.vue'
import EditPage from '~/pages/admin/articles/[id]/index.vue'

vi.mock('@vueup/vue-quill', () => ({ QuillEditor: { template: '<div />' } }))

const deleted = vi.fn()
registerEndpoint('/api/admin/session', () => ({ authenticated: true, email: 'admin@example.com' }))
registerEndpoint('/api/admin/articles', () => ({
  articles: [{ id: 'a1', slug: 'litio', title: 'Litio', status: 'draft', category: 'news', description: null, image: null, updatedAt: '2026-12-01T00:00:00Z' }],
}))
registerEndpoint('/api/admin/articles/a1', {
  method: 'DELETE',
  handler: () => { deleted(); return { success: true } },
})
registerEndpoint('/api/admin/articles/a2', {
  method: 'GET',
  handler: () => ({ id: 'a2', title: 'Cobre', slug: 'cobre', description: null, image: null, author: null, category: 'news', status: 'draft', bodyHtml: '<p>x</p>', textUpdatedAt: '2026-12-01T00:00:00Z' }),
})
registerEndpoint('/api/admin/articles/a2', {
  method: 'PATCH',
  handler: () => { throw createError({ statusCode: 401 }) },
})
registerEndpoint('/api/admin/articles/a2/translations', () => ({ translations: [] }))
registerEndpoint('/api/admin/tasks', () => ({ tasks: [] }))

describe('admin article screens', () => {
  it('does not delete without confirmation', async () => {
    const confirm = vi.fn(() => false)
    window.confirm = confirm
    const page = await mountSuspended(ListPage, { route: '/' })
    expect(page.text()).toContain('Litio')

    await page.get('button[data-test="delete"]').trigger('click')
    await flushPromises()

    expect(confirm).toHaveBeenCalled()
    expect(deleted).not.toHaveBeenCalled()
  })

  it('keeps the text and explains when the session expired on save', async () => {
    const page = await mountSuspended(EditPage, { route: '/admin/articles/a2' })
    await flushPromises()
    const title = page.get('#article-title')
    await title.setValue('Cobre nativo')
    await page.get('form').trigger('submit')
    await flushPromises()
    await new Promise((resolve) => setTimeout(resolve, 50))

    expect(page.text()).toContain('Tu sesión expiró. Inicia sesión en otra pestaña y guarda de nuevo.')
    expect((title.element as HTMLInputElement).value).toBe('Cobre nativo')
  })
})
