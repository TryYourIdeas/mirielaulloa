<script setup lang="ts">
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

const props = defineProps<{ modelValue: string, label: string, readOnly?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: string], 'user-edit': [] }>()

type Editor = InstanceType<typeof import('quill').default>

// vue-quill would load HTML by assigning innerHTML, which Quill 2 does not understand (it silently
// drops <ul>), so the content goes through Quill's clipboard converter instead.
let quill: Editor | null = null
let current = ''

function load(html: string) {
  if (!quill) return
  current = html
  quill.setContents(quill.clipboard.convert({ html, text: '' }), 'silent')
  quill.history.clear()
}

function onReady(editor: Editor) {
  quill = editor
  load(props.modelValue)
  quill.enable(!props.readOnly)
}

// vue-quill reads its own readOnly prop only when the editor is created.
watch(() => props.readOnly, (readOnly) => quill?.enable(!readOnly))

watch(() => props.modelValue, (value) => {
  if (value !== current) load(value)
})

function onTextChange(event: { source?: string }) {
  if (!quill) return
  current = quill.root.innerHTML
  emit('update:modelValue', current)
  if (event?.source === 'user') emit('user-edit')
}
</script>

<template>
  <div role="group" :aria-label="label">
    <span :class="adminLabel">{{ label }}</span>
    <ClientOnly>
      <QuillEditor
        theme="snow"
        content-type="html"
        :toolbar="EDITOR_TOOLBAR"
        :options="{ formats: EDITOR_FORMATS }"
        class="min-h-64 bg-white text-ink-900"
        @ready="onReady"
        @text-change="onTextChange"
      />
    </ClientOnly>
  </div>
</template>
