export type SaveState = 'unchanged' | 'modified' | 'saving' | 'saved'

export function useSaveState(save: () => Promise<void>) {
  const state = ref<SaveState>('unchanged')

  function markModified() {
    if (state.value !== 'saving') state.value = 'modified'
  }

  async function submit() {
    if (state.value !== 'modified') return
    state.value = 'saving'
    try {
      await save()
      state.value = 'saved'
    } catch {
      state.value = 'modified'
    }
  }

  return { state, markModified, submit }
}
