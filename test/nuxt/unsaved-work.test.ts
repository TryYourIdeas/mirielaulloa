import { describe, it, expect, vi } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import { defineComponent, h } from 'vue'
import RichText from '~/components/admin/RichText.vue'
import TranslationEditor from '~/components/admin/TranslationEditor.vue'
import { useSaveState } from '~/composables/useSaveState'

const editor = vi.hoisted(() => ({
  enable: vi.fn(), setContents: vi.fn(), history: { clear: vi.fn() }, clipboard: { convert: vi.fn() }, root: { innerHTML: '' },
}))
vi.mock('@vueup/vue-quill', () => ({
  QuillEditor: { emits: ['ready', 'textChange'], mounted(this: { $emit: (name: string, value: unknown) => void }) { this.$emit('ready', editor) }, template: '<div />' },
}))

describe('the editor lock', () => {
  it('follows readOnly after the editor exists', async () => {
    const wrapper = await mountSuspended(RichText, { props: { modelValue: '', label: 'Texto', readOnly: true } })
    await vi.waitFor(() => expect(editor.enable).toHaveBeenLastCalledWith(false))
    await wrapper.setProps({ readOnly: false })
    expect(editor.enable).toHaveBeenLastCalledWith(true)
  })
})

describe('edits made while a save is in flight', () => {
  it('are still unsaved afterwards', async () => {
    let finish!: () => void
    const save = useSaveState(() => new Promise<void>((resolve) => { finish = resolve }))
    save.markModified()
    const submitting = save.submit()
    expect(save.unsaved.value).toBe(false)
    save.markModified()
    expect(save.unsaved.value).toBe(true)
    finish()
    await submitting
    expect(save.state.value).toBe('modified')
    expect(save.unsaved.value).toBe(true)
  })
})

describe('a translation with unsaved text', () => {
  it('tells the page', async () => {
    const onDirty = vi.fn()
    const Host = defineComponent(() => () => h(TranslationEditor, { articleId: 'a', locale: 'en', translation: null, sourceUpdatedAt: '', onDirty }))
    const wrapper = await mountSuspended(Host)
    await wrapper.get('#title-en').setValue('Hello')
    expect(onDirty).toHaveBeenLastCalledWith(true)
  })
})
