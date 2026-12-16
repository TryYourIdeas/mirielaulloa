<script setup lang="ts">
import { useI18n } from '~/composables/useI18n'
import type { Category } from '~~/shared/utils/article'

const { t, lang, applyStoredPreference } = useI18n()
onMounted(applyStoredPreference)

const route = useRoute()
const slug = String(route.params.slug)
const requestFetch = useRequestFetch()

const { data: article, error } = await useAsyncData(
  `article-${slug}`,
  () => requestFetch<{ title: string, description: string | null, image: string | null, author: string | null, category: Category, bodyHtml: string }>(
    `/api/articles/${encodeURIComponent(slug)}`, { query: { lang: lang.value } },
  ),
  { watch: [lang] },
)

// Only a missing article is a 404; an outage shows the message below instead.
if (error.value?.statusCode === 404) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

useSeoMeta({
  title: () => (article.value ? `${article.value.title} · Miriela Ulloa` : t.value.articles.title),
  description: () => article.value?.description ?? t.value.articles.intro,
  ogTitle: () => article.value?.title,
  ogImage: () => article.value?.image ?? undefined,
  ogType: 'article',
})
</script>

<template>
  <div class="min-h-screen bg-sand-50">
    <Topbar />
    <main class="mx-auto max-w-3xl px-5 pt-32 pb-20">
      <NuxtLink to="/articles" class="text-sm font-bold text-clay-600">← {{ t.articles.back }}</NuxtLink>
      <p v-if="error || !article" role="alert" class="mt-10 text-clay-700">{{ t.articles.error }}</p>
      <article v-else class="mt-8">
        <p class="text-[11px] font-extrabold tracking-[0.2em] text-clay-600 uppercase">{{ t.articles.categories[article.category] }}</p>
        <h1 class="mt-3 font-display text-4xl leading-tight text-ink-900 sm:text-5xl">{{ article.title }}</h1>
        <p v-if="article.author" class="mt-3 text-sm text-ink-500">{{ article.author }}</p>
        <img v-if="article.image" :src="article.image" alt="" class="mt-8 w-full rounded-2xl">
        <!-- Built by the server from Markdown with raw HTML disabled. -->
        <!-- eslint-disable-next-line vue/no-v-html -->
        <div class="article-body mt-8" v-html="article.bodyHtml" />
      </article>
    </main>
  </div>
</template>
