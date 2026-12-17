<script setup lang="ts">
definePageMeta({ middleware: 'admin-auth' })
useHead({ title: 'Admin · Vista previa', meta: [{ name: 'robots', content: 'noindex' }] })

const route = useRoute()
const requestFetch = useRequestFetch()
const { data: article, error } = await useAsyncData(`admin-preview-${route.params.id}`, () =>
  requestFetch<{ title: string, description: string | null, image: string | null, bodyHtml: string }>(`/api/admin/articles/${route.params.id}`))
</script>

<template>
  <main class="mx-auto max-w-3xl px-5 py-10">
    <p v-if="error || !article" role="alert" class="text-clay-700">No se pudo cargar este artículo.</p>
    <article v-else>
      <h1 class="font-display text-5xl text-ink-900">{{ article.title }}</h1>
      <p v-if="article.description" class="mt-4 text-lg text-ink-600">{{ article.description }}</p>
      <img v-if="article.image" :src="article.image" alt="" class="mt-8 w-full rounded-2xl">
      <!-- Built by the server from Markdown with raw HTML disabled. -->
      <!-- eslint-disable-next-line vue/no-v-html -->
      <div class="article-body mt-8" v-html="article.bodyHtml" />
    </article>
  </main>
</template>
