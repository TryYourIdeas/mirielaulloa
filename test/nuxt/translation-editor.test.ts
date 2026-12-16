import { describe, it, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import TranslationEditor from '~/components/admin/TranslationEditor.vue'

vi.mock('@vueup/vue-quill', () => ({ QuillEditor: { template: '<div />' } }))

const translation = { locale: 'en' as const, title: 'Hello', description: null, bodyHtml: '<p>x</p>', status: 'draft' as const, updatedAt: '2026-12-02T00:00:00.000Z' }
const WARNING = 'El texto en español cambió después de esta traducción.'

describe('AdminTranslationEditor', () => {
  it.each([
    ['2026-12-03T00:00:00.000Z', true],
    ['2026-12-01T00:00:00.000Z', false],
  ])('warns about a Spanish text changed at %s: %s', async (sourceUpdatedAt, expected) => {
    const editor = await mountSuspended(TranslationEditor, { props: { articleId: 'a', locale: 'en', translation, sourceUpdatedAt } })
    expect(editor.text().includes(WARNING)).toBe(expected)
  })

  it('cannot be saved without a title and a text', async () => {
    const editor = await mountSuspended(TranslationEditor, { props: { articleId: 'a', locale: 'pt', translation: null, sourceUpdatedAt: '' } })
    expect(editor.get('button[type="submit"]').attributes('disabled')).toBeDefined()
  })
})
