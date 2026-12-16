<script setup lang="ts">
import type { ArticleInput } from '~~/shared/utils/article'

definePageMeta({ middleware: 'admin-auth' })

const route = useRoute()
const router = useRouter()
const id = String(route.params.id)
const isNew = id === 'new'
useHead({ title: isNew ? 'Admin · Nuevo artículo' : 'Admin · Editar artículo', meta: [{ name: 'robots', content: 'noindex' }] })

const article = ref<ArticleInput>({ title: '', slug: '', description: null, image: null, author: null, category: 'news', status: 'draft', bodyHtml: '' })
const textUpdatedAt = ref('')
const error = ref('')
const loadFailed = ref(false)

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
}

const { state, markModified, submit } = useSaveState(async () => {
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
    <AdminArticleForm v-else :model-value="article" :is-new="isNew" :save-state="state" :error="error" @update:model-value="update" @save="submit" />
  </main>
</template>
