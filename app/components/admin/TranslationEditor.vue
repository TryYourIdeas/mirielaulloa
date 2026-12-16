<script setup lang="ts">
import { hasContent } from '~~/shared/utils/article'

export interface Translation {
  locale: 'en' | 'pt'
  title: string
  description: string | null
  bodyHtml: string
  status: 'draft' | 'published'
  updatedAt: string
}

const props = defineProps<{ articleId: string, locale: 'en' | 'pt', translation: Translation | null, sourceUpdatedAt: string }>()
const emit = defineEmits<{ saved: [translation: Translation], deleted: [] }>()

const title = ref(props.translation?.title ?? '')
const description = ref(props.translation?.description ?? '')
const bodyHtml = ref(props.translation?.bodyHtml ?? '')
const status = ref<Translation['status']>(props.translation?.status ?? 'draft')
const error = ref('')
const notice = ref('')
const saving = ref(false)

const stale = computed(() => Boolean(props.translation) && new Date(props.translation!.updatedAt) < new Date(props.sourceUpdatedAt))
const incomplete = computed(() => !title.value.trim() || !hasContent(bodyHtml.value))
const path = computed(() => `/api/admin/articles/${props.articleId}/translations/${props.locale}`)

async function save() {
  saving.value = true
  error.value = ''
  notice.value = ''
  try {
    const { translation } = await $fetch<{ translation: Translation }>(path.value, {
      method: 'PUT',
      body: { title: title.value, description: description.value, bodyHtml: bodyHtml.value, status: status.value },
    })
    notice.value = 'Traducción guardada.'
    emit('saved', translation)
  } catch (err) {
    error.value = errorMessage(err, 'No se pudo guardar la traducción')
  } finally {
    saving.value = false
  }
}

async function remove() {
  if (!window.confirm('¿Eliminar esta traducción? Los visitantes verán el texto en español.')) return
  error.value = ''
  notice.value = ''
  try {
    await $fetch(path.value, { method: 'DELETE' })
    title.value = description.value = bodyHtml.value = ''
    status.value = 'draft'
    emit('deleted')
  } catch (err) {
    error.value = errorMessage(err, 'No se pudo eliminar la traducción')
  }
}
</script>

<template>
  <form class="space-y-5" @submit.prevent="save">
    <p v-if="error" role="alert" class="rounded-lg bg-clay-100 p-3 text-clay-700">{{ error }}</p>
    <p v-if="notice" role="status" class="text-ink-600">{{ notice }}</p>
    <p v-if="stale" role="status" class="rounded-lg border border-gold-400 p-3 text-ink-800">El texto en español cambió después de esta traducción.</p>

    <div>
      <label :for="`title-${locale}`" :class="adminLabel">Título</label>
      <input :id="`title-${locale}`" v-model="title" :class="adminField">
    </div>
    <div>
      <label :for="`description-${locale}`" :class="adminLabel">Descripción</label>
      <textarea :id="`description-${locale}`" v-model="description" rows="2" :class="adminField" />
    </div>
    <div>
      <label :for="`status-${locale}`" :class="adminLabel">Estado</label>
      <select :id="`status-${locale}`" v-model="status" :class="adminField">
        <option value="draft">Borrador (se muestra el español)</option>
        <option value="published">Publicado</option>
      </select>
    </div>
    <AdminRichText v-model="bodyHtml" label="Texto" />

    <div class="flex flex-wrap gap-3">
      <button type="submit" :class="adminButton" :disabled="saving || incomplete">
        {{ saving ? 'Guardando…' : 'Guardar traducción' }}
      </button>
      <button v-if="translation" type="button" :class="adminButtonSecondary" @click="remove">Eliminar traducción</button>
    </div>
  </form>
</template>
