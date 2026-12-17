<script setup lang="ts">
import { useI18n } from '~/composables/useI18n'
import { CATEGORIES, type Category } from '~~/shared/utils/article'

const { t, lang, applyStoredPreference } = useI18n()
onMounted(applyStoredPreference)

const route = useRoute()
const category = computed(() => CATEGORIES.find((key) => key === route.query.category))
const requestFetch = useRequestFetch()

interface Summary {
  slug: string
  title: string
  description: string | null
  image: string | null
  category: Category
  publishedAt: string | null
}

const { data, error } = await useAsyncData(
  'articles',
  () => requestFetch<{ articles: Summary[] }>('/api/articles', { query: { lang: lang.value, category: category.value } }),
  { watch: [lang, category] },
)

useSeoMeta({
  title: () => `${t.value.articles.title} · Miriela Ulloa`,
  description: () => t.value.articles.intro,
})

const chip = (active: boolean) => [
  'rounded-full border px-4 py-2 text-sm font-bold transition-colors',
  active ? 'border-ink-800 bg-ink-800 text-sand-50' : 'border-sand-300 text-ink-700 hover:border-clay-500',
]
</script>

<template>
  <div class="min-h-screen bg-sand-50">
    <Topbar />
    <main class="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8">
      <h1 class="font-display text-5xl font-medium text-ink-900">{{ t.articles.title }}</h1>
      <p class="mt-4 max-w-2xl text-lg text-ink-600">{{ t.articles.intro }}</p>

      <nav class="mt-8 flex flex-wrap gap-2" :aria-label="t.articles.title">
        <NuxtLink to="/articles" :class="chip(!category)" :aria-current="!category ? 'page' : undefined">{{ t.articles.all }}</NuxtLink>
        <NuxtLink
          v-for="key in CATEGORIES"
          :key="key"
          :to="{ path: '/articles', query: { category: key } }"
          :data-category="key"
          :class="chip(category === key)"
          :aria-current="category === key ? 'page' : undefined"
        >
          {{ t.articles.categories[key] }}
        </NuxtLink>
      </nav>

      <p v-if="error" role="alert" class="mt-10 text-clay-700">{{ t.articles.error }}</p>
      <p v-else-if="!data?.articles.length" class="mt-10 text-ink-600">{{ t.articles.empty }}</p>
      <ul v-else class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li v-for="article in data.articles" :key="article.slug">
          <ArticleCard :article="article" />
        </li>
      </ul>
    </main>
  </div>
</template>
