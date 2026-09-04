<template>
  <section id="publications" class="bg-gray-50 px-4 py-20">
    <div class="mx-auto max-w-5xl">
      <h2 class="mb-6 text-2xl font-bold text-gray-900">Publications</h2>
      <ul class="space-y-3">
        <li v-for="pub in publications" :key="pub.title">
          <a :href="pub.url" class="font-medium text-blue-600 hover:underline">
            {{ pub.title }}
          </a>
          <span class="text-sm text-gray-500"> &mdash; {{ pub.venue }}, {{ pub.year }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Publication {
  title: string
  venue: string
  year: number
  url: string
}

const publications: Publication[] = [
  { title: 'Placeholder Publication Title 1', venue: 'Placeholder Journal', year: 2024, url: '#' },
  { title: 'Placeholder Publication Title 2', venue: 'Placeholder Conference', year: 2023, url: '#' },
  { title: 'Placeholder Publication Title 3', venue: 'Placeholder Report Series', year: 2022, url: '#' },
]
</script>
