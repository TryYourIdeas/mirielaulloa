<script setup lang="ts">
import { QuillEditor } from '@vueup/vue-quill'
import '@vueup/vue-quill/dist/vue-quill.snow.css'

const props = defineProps<{ modelValue: string, label: string, readOnly?: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: string], 'user-edit': [] }>()

const content = computed({
  get: () => props.modelValue,
  set: (value: string) => emit('update:modelValue', value),
})

function onTextChange(event: { source?: string }) {
  if (event?.source === 'user') emit('user-edit')
}
</script>

<template>
  <div role="group" :aria-label="label">
    <span :class="adminLabel">{{ label }}</span>
    <ClientOnly>
      <QuillEditor
        v-model:content="content"
        theme="snow"
        content-type="html"
        toolbar="essential"
        :read-only="readOnly"
        class="min-h-64 bg-white text-ink-900"
        @text-change="onTextChange"
      />
    </ClientOnly>
  </div>
</template>
