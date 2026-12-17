<script setup lang="ts">
import { CATEGORIES, slugify, type ArticleInput } from '~~/shared/utils/article'
import { translations } from '~/lib/content'
import type { SaveState } from '~/composables/useSaveState'

const props = defineProps<{ modelValue: ArticleInput, isNew: boolean, saveState: SaveState, error: string }>()
const emit = defineEmits<{ 'update:modelValue': [value: ArticleInput], save: [] }>()

const CATEGORY_LABELS = translations.es.articles.categories

function set<K extends keyof ArticleInput>(key: K, value: ArticleInput[K]) {
  emit('update:modelValue', { ...props.modelValue, [key]: value })
}

const value = (event: Event) => (event.target as HTMLInputElement).value

function onTitle(event: Event) {
  const title = value(event)
  // The slug follows the title only while nobody has typed their own.
  const follows = props.isNew && props.modelValue.slug === slugify(props.modelValue.title)
  emit('update:modelValue', { ...props.modelValue, title, ...(follows ? { slug: slugify(title) } : {}) })
}

const uploading = ref(false)
const uploadError = ref('')

async function onImage(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0]
  if (!file) return
  uploading.value = true
  uploadError.value = ''
  try {
    const form = new FormData()
    form.append('file', file)
    const { url } = await $fetch<{ url: string }>('/api/admin/articles/upload-image', { method: 'POST', body: form })
    set('image', url)
  } catch (error) {
    uploadError.value = errorMessage(error, 'No se pudo subir la imagen')
  } finally {
    uploading.value = false
    input.value = ''
  }
}
</script>

<template>
  <form class="space-y-5" @submit.prevent="emit('save')">
    <p v-if="error" role="alert" class="rounded-lg bg-clay-100 p-3 text-clay-700">{{ error }}</p>

    <div>
      <label for="article-title" :class="adminLabel">Título</label>
      <input id="article-title" :value="modelValue.title" required :class="adminField" @input="onTitle">
    </div>
    <div>
      <label for="article-slug" :class="adminLabel">Slug</label>
      <input id="article-slug" :value="modelValue.slug" required :class="adminField" @input="set('slug', value($event))">
    </div>
    <div>
      <label for="article-description" :class="adminLabel">Descripción</label>
      <textarea id="article-description" :value="modelValue.description ?? ''" rows="2" :class="adminField" @input="set('description', value($event))" />
    </div>
    <div>
      <label for="article-image" :class="adminLabel">Imagen</label>
      <input id="article-image" type="file" accept="image/jpeg,image/png,image/webp,image/gif" :disabled="uploading" class="mt-1 block text-sm" @change="onImage">
      <p v-if="uploading" role="status" class="text-sm text-ink-600">Subiendo…</p>
      <p v-if="uploadError" role="alert" class="text-sm text-clay-700">{{ uploadError }}</p>
      <div v-if="modelValue.image" class="mt-2 flex items-center gap-4">
        <img :src="modelValue.image" alt="Imagen del artículo" class="size-24 rounded-lg object-cover">
        <button type="button" class="text-sm underline" @click="set('image', null)">Quitar imagen</button>
      </div>
    </div>
    <div class="grid gap-5 sm:grid-cols-3">
      <div>
        <label for="article-author" :class="adminLabel">Autor</label>
        <input id="article-author" :value="modelValue.author ?? ''" :class="adminField" @input="set('author', value($event))">
      </div>
      <div>
        <label for="article-category" :class="adminLabel">Categoría</label>
        <select id="article-category" :value="modelValue.category" :class="adminField" @change="set('category', value($event) as ArticleInput['category'])">
          <option v-for="key in CATEGORIES" :key="key" :value="key">{{ CATEGORY_LABELS[key] }}</option>
        </select>
      </div>
      <div>
        <label for="article-status" :class="adminLabel">Estado</label>
        <select id="article-status" :value="modelValue.status" :class="adminField" @change="set('status', value($event) as ArticleInput['status'])">
          <option value="draft">Borrador</option>
          <option value="published">Publicado</option>
        </select>
      </div>
    </div>
    <AdminRichText :model-value="modelValue.bodyHtml" label="Texto" @update:model-value="set('bodyHtml', $event)" />
    <AdminSaveButton :state="saveState" />
  </form>
</template>
