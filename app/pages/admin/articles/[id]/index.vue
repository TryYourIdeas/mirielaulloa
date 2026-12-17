<script setup lang="ts">
import type { ArticleInput } from '~~/shared/utils/article'
import type { Translation } from '~/components/admin/TranslationEditor.vue'

definePageMeta({ middleware: 'admin-auth' })

const route = useRoute()
const backgroundTasks = useBackgroundTasks()
const router = useRouter()
const id = String(route.params.id)
const isNew = id === 'new'
useHead({ title: isNew ? 'Admin · Nuevo artículo' : 'Admin · Editar artículo', meta: [{ name: 'robots', content: 'noindex' }] })

const article = ref<ArticleInput>({ title: '', slug: '', description: null, image: null, author: null, category: 'news', status: 'draft', bodyHtml: '' })
const textUpdatedAt = ref('')
const error = ref('')
const loadFailed = ref(false)

const TABS = [{ code: 'es', label: 'Español' }, { code: 'en', label: 'English' }, { code: 'pt', label: 'Português' }] as const
const tab = ref<'es' | 'en' | 'pt'>('es')
const translations = ref<Translation[]>([])
const translationFor = (locale: string) => translations.value.find((entry) => entry.locale === locale) ?? null
function replaceTranslation(locale: 'en' | 'pt', translation?: Translation) {
  translations.value = [...translations.value.filter((entry) => entry.locale !== locale), ...(translation ? [translation] : [])]
}

if (!isNew) {
  const requestFetch = useRequestFetch()
  const { data, error: fetchError } = await useAsyncData(`admin-article-${id}`, () =>
    requestFetch<ArticleInput & { textUpdatedAt: string }>(`/api/admin/articles/${id}`))
  if (data.value) {
    const { textUpdatedAt: changed, ...fields } = data.value
    article.value = fields
    textUpdatedAt.value = changed
  }
  loadFailed.value = Boolean(fetchError.value)

  if (!fetchError.value) {
    const { data: saved, error: translationsError } = await useAsyncData(`admin-translations-${id}`, () =>
      requestFetch<{ translations: Translation[] }>(`/api/admin/articles/${id}/translations`))
    translations.value = saved.value?.translations ?? []
    // Editing a translation that failed to load would overwrite it.
    loadFailed.value = Boolean(translationsError.value)
    // Loaded during rendering, so a reload in mid-translation shows the language already locked.
    await backgroundTasks.refresh(requestFetch as typeof $fetch).catch(() => {})
  }
}

const { state, unsaved, markModified, submit } = useSaveState(async () => {
  error.value = ''
  try {
    if (isNew) {
      const { article: created } = await $fetch<{ article: { id: string } }>('/api/admin/articles', { method: 'POST', body: article.value })
      await router.push(`/admin/articles/${created.id}`)
    } else {
      const { article: saved } = await $fetch<{ article: { textUpdatedAt: string } }>(`/api/admin/articles/${id}`, { method: 'PATCH', body: article.value })
      textUpdatedAt.value = saved.textUpdatedAt
    }
  } catch (err) {
    error.value = errorMessage(err, 'No se pudo guardar el artículo')
    throw err
  }
})

const dirtyTranslations = reactive({ en: false, pt: false })
useUnsavedGuard(() => unsaved.value || dirtyTranslations.en || dirtyTranslations.pt)

function update(value: ArticleInput) {
  article.value = value
  markModified()
}
</script>

<template>
  <main class="mx-auto max-w-3xl px-5 py-10">
    <AdminBreadcrumb
      :items="[{ label: 'Admin' }, { label: 'Artículos', to: '/admin/articles' }, { label: isNew ? 'Nuevo' : 'Editar' }]"
    />
    <h1 class="mb-8 font-display text-4xl text-ink-900">{{ isNew ? 'Nuevo artículo' : 'Editar artículo' }}</h1>

    <p v-if="loadFailed" role="alert" class="text-clay-700">No se pudo cargar este artículo.</p>
    <template v-else>
      <div v-if="!isNew" role="tablist" aria-label="Idioma" class="mb-8 flex gap-2 border-b border-sand-200">
        <button
          v-for="entry in TABS"
          :id="`tab-${entry.code}`"
          :key="entry.code"
          type="button"
          role="tab"
          :aria-selected="tab === entry.code"
          :aria-controls="`panel-${entry.code}`"
          class="cursor-pointer px-4 py-2 text-sm font-bold"
          :class="tab === entry.code ? 'border-b-2 border-clay-600 text-clay-600' : 'text-ink-600'"
          @click="tab = entry.code"
        >
          {{ entry.label }}
          <span v-if="translationFor(entry.code)" class="font-normal">
            ({{ translationFor(entry.code)!.status === 'published' ? 'publicado' : 'borrador' }})
          </span>
        </button>
      </div>

      <div v-show="tab === 'es'" id="panel-es" role="tabpanel">
        <AdminArticleForm :model-value="article" :is-new="isNew" :save-state="state" :error="error" @update:model-value="update" @save="submit" />
      </div>
      <!-- Kept mounted so switching tabs does not lose unsaved text. -->
      <template v-if="!isNew">
        <div v-for="locale in (['en', 'pt'] as const)" v-show="tab === locale" :id="`panel-${locale}`" :key="locale" role="tabpanel">
          <AdminTranslationEditor
            :article-id="id"
            :locale="locale"
            :translation="translationFor(locale)"
            :source-updated-at="textUpdatedAt"
            @dirty="dirtyTranslations[locale] = $event"
            @saved="replaceTranslation(locale, $event)"
            @deleted="replaceTranslation(locale)"
          />
        </div>
      </template>
    </template>
  </main>
</template>
