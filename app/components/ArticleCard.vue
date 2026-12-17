<script setup lang="ts">
import { useI18n } from '~/composables/useI18n'
import type { Category } from '~~/shared/utils/article'

const props = defineProps<{
  article: { slug: string, title: string, description: string | null, image: string | null, category: Category, publishedAt: string | null }
}>()

const { t, htmlLang } = useI18n()
const date = computed(() => (props.article.publishedAt
  ? new Intl.DateTimeFormat(htmlLang.value, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(props.article.publishedAt))
  : ''))
</script>

<template>
  <NuxtLink :to="`/articles/${article.slug}`" class="group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white transition-shadow hover:shadow-lg">
    <img v-if="article.image" :src="article.image" alt="" loading="lazy" class="aspect-video w-full object-cover">
    <div class="flex flex-1 flex-col gap-3 p-6">
      <p class="text-[11px] font-extrabold tracking-[0.2em] text-clay-600 uppercase">{{ t.articles.categories[article.category] }}</p>
      <h2 class="font-display text-2xl leading-tight text-ink-900 group-hover:text-clay-600">{{ article.title }}</h2>
      <p v-if="article.description" class="text-ink-600">{{ article.description }}</p>
      <time v-if="article.publishedAt" :datetime="article.publishedAt" class="mt-auto text-sm text-ink-500">{{ date }}</time>
    </div>
  </NuxtLink>
</template>
