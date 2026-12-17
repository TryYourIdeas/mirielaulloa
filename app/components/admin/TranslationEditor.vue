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
const emit = defineEmits<{ saved: [translation: Translation], deleted: [], dirty: [value: boolean] }>()

const title = ref(props.translation?.title ?? '')
const description = ref(props.translation?.description ?? '')
const bodyHtml = ref(props.translation?.bodyHtml ?? '')
const status = ref<Translation['status']>(props.translation?.status ?? 'draft')
const error = ref('')
const notice = ref('')
const saving = ref(false)

const { taskFor, enqueueTranslation, retry, refresh } = useBackgroundTasks()
const task = taskFor(() => props.articleId, () => props.locale)
// The server's task list decides the lock, so it survives reloads and other tabs.
const locked = computed(() => task.value?.status === 'pending' || task.value?.status === 'running')
const failed = computed(() => (task.value?.status === 'failed' ? task.value : null))
const ready = computed(() => (task.value?.status === 'succeeded' ? task.value : null))

// True once the form has been edited since it was loaded, saved or filled from a draft.
const dirty = ref(false)
watch(dirty, (value) => emit('dirty', value))
let edits = 0
function markDirty() {
  edits += 1
  dirty.value = true
}
const appliedTaskId = ref('')
const pendingDraft = computed(() => (ready.value && ready.value.id !== appliedTaskId.value && dirty.value ? ready.value : null))

function applyDraft() {
  const draft = ready.value?.result as { title: string, description: string | null, bodyHtml: string } | null | undefined
  if (!draft) return
  title.value = draft.title
  description.value = draft.description ?? ''
  bodyHtml.value = draft.bodyHtml
  status.value = 'draft'
  appliedTaskId.value = ready.value!.id
  dirty.value = false
  notice.value = 'Borrador de IA cargado. Revísalo, elige el estado y guarda.'
}

watch(ready, (value) => {
  if (value && value.id !== appliedTaskId.value && !dirty.value) applyDraft()
}, { immediate: true })

function confirmDraft() {
  if (window.confirm('¿Reemplazar tus cambios por el borrador de la IA?')) applyDraft()
}

// A safety net for proxies that buffer the event stream: ask while a draft is being generated.
let poll: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  watch(locked, (value) => {
    clearInterval(poll)
    if (value) poll = setInterval(() => void refresh().catch(() => {}), 5000)
  }, { immediate: true })
})
onBeforeUnmount(() => clearInterval(poll))

async function suggest() {
  if ((title.value || hasContent(bodyHtml.value)) && !window.confirm('¿Reemplazar el texto actual por un borrador de la IA?')) return
  error.value = ''
  notice.value = ''
  try {
    await enqueueTranslation(props.articleId, props.locale)
    dirty.value = false
  } catch (err) {
    const waiting = (err as { data?: { data?: { status?: string } } }).data?.data?.status === 'succeeded'
    if (waiting && window.confirm('Hay un borrador esperando revisión. ¿Sustituirlo por uno nuevo?')) {
      try {
        await enqueueTranslation(props.articleId, props.locale, { replace: true })
        dirty.value = false
      } catch (retryError) {
        error.value = errorMessage(retryError, 'No se pudo generar el borrador')
      }
    } else if (!waiting) {
      error.value = errorMessage(err, 'No se pudo generar el borrador')
    }
  }
}

async function retryDraft() {
  error.value = ''
  try {
    await retry(failed.value!.id)
  } catch (err) {
    error.value = errorMessage(err, 'No se pudo reintentar')
  }
}

const stale = computed(() => Boolean(props.translation) && new Date(props.translation!.updatedAt) < new Date(props.sourceUpdatedAt))
const incomplete = computed(() => !title.value.trim() || !hasContent(bodyHtml.value))
const path = computed(() => `/api/admin/articles/${props.articleId}/translations/${props.locale}`)

async function save() {
  saving.value = true
  error.value = ''
  notice.value = ''
  const sent = edits
  try {
    const { translation } = await $fetch<{ translation: Translation }>(path.value, {
      method: 'PUT',
      body: { title: title.value, description: description.value, bodyHtml: bodyHtml.value, status: status.value },
    })
    notice.value = 'Traducción guardada.'
    if (edits === sent) dirty.value = false
    emit('saved', translation)
    await refresh().catch(() => {})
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
    dirty.value = false
    emit('deleted')
  } catch (err) {
    error.value = errorMessage(err, 'No se pudo eliminar la traducción')
  }
}
</script>

<template>
  <form class="space-y-5" @submit.prevent="save" @input="markDirty" @change="markDirty">
    <p v-if="error" role="alert" class="rounded-lg bg-clay-100 p-3 text-clay-700">{{ error }}</p>
    <p v-if="notice" role="status" class="text-ink-600">{{ notice }}</p>
    <p v-if="stale" role="status" class="rounded-lg border border-gold-400 p-3 text-ink-800">El texto en español cambió después de esta traducción.</p>

    <p v-if="failed" role="alert" class="flex flex-wrap items-center gap-3 rounded-lg bg-clay-100 p-3 text-clay-700">
      <span>El último borrador falló: {{ failed.error || 'error desconocido' }}</span>
      <button type="button" :class="adminButtonSecondary" @click="retryDraft">Reintentar</button>
    </p>
    <p v-if="locked" role="status" class="rounded-lg border border-sand-300 p-3 text-ink-800">
      Generando el borrador… Este idioma queda bloqueado hasta que termine.
    </p>
    <div v-if="pendingDraft" role="status" class="flex flex-wrap items-center gap-3 rounded-lg border border-gold-400 p-3 text-ink-800">
      <span>Borrador de IA listo. No se aplicó porque tienes cambios sin guardar.</span>
      <button type="button" data-test="apply-draft" :class="adminButtonSecondary" @click="confirmDraft">Aplicar</button>
    </div>
    <button type="button" :class="adminButtonSecondary" :disabled="locked" @click="suggest">
      Generar borrador con IA desde el español
    </button>

    <div>
      <label :for="`title-${locale}`" :class="adminLabel">Título</label>
      <input :id="`title-${locale}`" v-model="title" :disabled="locked" :class="adminField">
    </div>
    <div>
      <label :for="`description-${locale}`" :class="adminLabel">Descripción</label>
      <textarea :id="`description-${locale}`" v-model="description" rows="2" :disabled="locked" :class="adminField" />
    </div>
    <div>
      <label :for="`status-${locale}`" :class="adminLabel">Estado</label>
      <select :id="`status-${locale}`" v-model="status" :disabled="locked" :class="adminField">
        <option value="draft">Borrador (se muestra el español)</option>
        <option value="published">Publicado</option>
      </select>
    </div>
    <AdminRichText v-model="bodyHtml" label="Texto" :read-only="locked" @user-edit="markDirty" />

    <div class="flex flex-wrap gap-3">
      <button type="submit" :class="adminButton" :disabled="locked || saving || incomplete">
        {{ saving ? 'Guardando…' : 'Guardar traducción' }}
      </button>
      <button v-if="translation" type="button" :class="adminButtonSecondary" :disabled="locked" @click="remove">Eliminar traducción</button>
    </div>
  </form>
</template>
