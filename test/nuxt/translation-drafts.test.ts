import { describe, it, expect, vi, beforeEach } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended, registerEndpoint } from '@nuxt/test-utils/runtime'
import TranslationEditor from '~/components/admin/TranslationEditor.vue'
import type { BackgroundTask } from '~/composables/useBackgroundTasks'

vi.mock('@vueup/vue-quill', () => ({ QuillEditor: { template: '<div />' } }))

let tasks: BackgroundTask[] = []
registerEndpoint('/api/admin/tasks', () => ({ tasks }))

const task = (status: BackgroundTask['status'], extra: Partial<BackgroundTask> = {}): BackgroundTask => ({
  id: 't1', type: 'article.translate', status, refType: 'article', refId: 'a', refKey: 'en', createdBy: 'x',
  error: null, result: null, createdAt: '', finishedAt: null, ...extra,
})
const draft = { title: 'AI title', description: null, bodyHtml: '<p>AI</p>' }

async function setTasks(next: BackgroundTask[]) {
  tasks = next
  useState<BackgroundTask[]>('background-tasks').value = next
  await flushPromises()
}

const mount = () => mountSuspended(TranslationEditor, { props: { articleId: 'a', locale: 'en', translation: null, sourceUpdatedAt: '' } })
const titleOf = (editor: Awaited<ReturnType<typeof mount>>) => editor.get('#title-en').element as HTMLInputElement

describe('AI drafts in the translation editor', () => {
  beforeEach(async () => { await setTasks([]) })

  it('is read-only while the draft is being generated', async () => {
    const editor = await mount()
    await setTasks([task('running')])
    expect(titleOf(editor).disabled).toBe(true)
    expect(editor.text()).toContain('Generando')
  })

  it('loads a finished draft into an untouched form', async () => {
    const editor = await mount()
    await setTasks([task('succeeded', { result: draft })])
    expect(titleOf(editor).value).toBe('AI title')
  })

  it('does not overwrite unsaved edits without asking', async () => {
    const editor = await mount()
    await editor.get('#title-en').setValue('Mine')
    await setTasks([task('succeeded', { result: draft })])
    expect(titleOf(editor).value).toBe('Mine')

    window.confirm = vi.fn(() => true)
    await editor.get('[data-test="apply-draft"]').trigger('click')
    expect(titleOf(editor).value).toBe('AI title')
  })

  it('offers to retry a failed draft', async () => {
    const editor = await mount()
    await setTasks([task('failed', { error: 'sin clave' })])
    expect(editor.text()).toContain('sin clave')
    expect(editor.text()).toContain('Reintentar')
  })
})
