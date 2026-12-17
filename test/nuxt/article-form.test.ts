import { describe, it, expect, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'
import { renderSuspended } from '@nuxt/test-utils/runtime'
import { fireEvent, screen } from '@testing-library/vue'
import ArticleForm from '~/components/admin/ArticleForm.vue'
import { EDITOR_TOOLBAR } from '~/utils/editorToolbar'
import type { ArticleInput } from '~~/shared/utils/article'

vi.mock('@vueup/vue-quill', () => ({ QuillEditor: { template: '<div />' } }))

const empty: ArticleInput = { title: '', slug: '', description: null, image: null, author: null, category: 'news', status: 'draft', bodyHtml: '' }

async function render(initial: ArticleInput, isNew: boolean) {
  const model = ref({ ...initial })
  await renderSuspended(defineComponent(() => () => h(ArticleForm, {
    modelValue: model.value,
    'onUpdate:modelValue': (value: ArticleInput) => { model.value = value },
    isNew,
    saveState: 'unchanged',
    error: '',
  })))
  return model
}

describe('AdminArticleForm', () => {
  it('offers only formatting that survives being saved', () => {
    for (const lost of ['underline', 'color', 'background', 'align', 'font', 'size']) {
      expect(JSON.stringify(EDITOR_TOOLBAR)).not.toContain(lost)
    }
  })

  it('labels every field', async () => {
    await render(empty, true)
    for (const label of ['Título', 'Slug', 'Descripción', 'Categoría', 'Estado', 'Autor', 'Imagen']) {
      expect(screen.getByLabelText(label, { exact: true })).toBeTruthy()
    }
  })

  it('keeps the slug following the title on a new article, until the slug is edited', async () => {
    const model = await render(empty, true)
    const title = screen.getByLabelText('Título', { exact: true })
    await fireEvent.update(title, 'Geo')
    await fireEvent.update(title, 'Geología')
    expect(model.value.slug).toBe('geologia')

    await fireEvent.update(screen.getByLabelText('Slug', { exact: true }), 'mi-enlace')
    await fireEvent.update(title, 'Geología aplicada')
    expect(model.value.slug).toBe('mi-enlace')
  })

  it('never changes the slug of an existing article', async () => {
    const model = await render({ ...empty, title: 'Viejo', slug: 'viejo' }, false)
    await fireEvent.update(screen.getByLabelText('Título', { exact: true }), 'Nuevo')
    expect(model.value.slug).toBe('viejo')
  })
})
