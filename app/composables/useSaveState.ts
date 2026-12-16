export type SaveState = 'unchanged' | 'modified' | 'saving' | 'saved'

export function useSaveState(save: () => Promise<void>) {
  const state = ref<SaveState>('unchanged')

  const changedDuringSave = ref(false)
  /** True while there is text that no save has sent. */
  const unsaved = computed(() => state.value === 'modified' || changedDuringSave.value)

  function markModified() {
    if (state.value === 'saving') changedDuringSave.value = true
    else state.value = 'modified'
  }

  async function submit() {
    if (state.value !== 'modified') return
    state.value = 'saving'
    try {
      await save()
      state.value = changedDuringSave.value ? 'modified' : 'saved'
    } catch {
      state.value = 'modified'
    }
    changedDuringSave.value = false
  }

  return { state, unsaved, markModified, submit }
}
