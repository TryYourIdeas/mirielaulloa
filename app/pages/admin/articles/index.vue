<script setup lang="ts">
import { translations } from '~/lib/content'
import type { Category } from '~~/shared/utils/article'

definePageMeta({ middleware: 'admin-auth' })
useHead({ title: 'Admin · Artículos', meta: [{ name: 'robots', content: 'noindex' }] })

interface Summary {
  id: string
  slug: string
  title: string
  description: string | null
  image: string | null
  category: Category
  status: 'draft' | 'published'
  updatedAt: string
}

const CATEGORY_LABELS = translations.es.articles.categories
const requestFetch = useRequestFetch()
const { data, error, refresh } = await useAsyncData('admin-articles', () => requestFetch<{ articles: Summary[] }>('/api/admin/articles'))
const articles = computed(() => data.value?.articles ?? [])
const deleteError = ref('')

async function remove(article: Summary) {
  if (!window.confirm(`¿Eliminar «${article.title}»? No se puede deshacer.`)) return
  deleteError.value = ''
  try {
    await $fetch(`/api/admin/articles/${article.id}`, { method: 'DELETE' })
    await refresh()
  } catch (err) {
    deleteError.value = errorMessage(err, 'No se pudo eliminar el artículo')
  }
}
</script>

<template>
  <main class="mx-auto max-w-4xl px-5 py-10">
    <AdminBreadcrumb :items="[{ label: 'Admin' }, { label: 'Artículos' }]" />
    <div class="flex items-center justify-between gap-4">
      <h1 class="font-display text-4xl text-ink-900">Artículos</h1>
      <NuxtLink to="/admin/articles/new" :class="adminButton">Nuevo artículo</NuxtLink>
    </div>

    <p v-if="deleteError" role="alert" class="mt-4 text-clay-700">{{ deleteError }}</p>
    <p v-if="error" role="alert" class="mt-8 text-clay-700">No se pudieron cargar los artículos.</p>
    <p v-else-if="!articles.length" class="mt-8 text-ink-600">Todavía no hay artículos.</p>

    <ul class="mt-8 divide-y divide-sand-200">
      <li v-for="article in articles" :key="article.id" class="flex gap-4 py-5">
        <img v-if="article.image" :src="article.image" alt="" class="size-20 shrink-0 rounded-lg object-cover">
        <div class="min-w-0 flex-1">
          <h2 class="font-display text-xl text-ink-900">{{ article.title }}</h2>
          <p class="text-sm text-ink-600">
            {{ CATEGORY_LABELS[article.category] }} · {{ article.status === 'published' ? 'Publicado' : 'Borrador' }}
          </p>
          <div class="mt-2 flex gap-4 text-sm">
            <NuxtLink :to="`/admin/articles/${article.id}`" class="text-clay-600 underline">Editar</NuxtLink>
            <NuxtLink :to="`/admin/articles/${article.id}/preview`" target="_blank" class="text-clay-600 underline">Vista previa</NuxtLink>
            <button type="button" data-test="delete" class="cursor-pointer text-clay-700 underline" @click="remove(article)">Eliminar</button>
          </div>
        </div>
      </li>
    </ul>
  </main>
</template>
