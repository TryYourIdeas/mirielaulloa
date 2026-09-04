<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
    <nav class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <a href="#top" class="flex items-center gap-3">
        <img
          src="https://placehold.co/40x40"
          alt="Miriela Ulloa profile photo"
          class="h-10 w-10 rounded-full object-cover"
        >
        <span class="font-semibold text-gray-900">Miriela Ulloa</span>
      </a>
      <ul class="flex gap-6 text-sm text-gray-600">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href" class="hover:text-blue-600">{{ link.label }}</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
const links = [
  { href: '#gis', label: 'GIS' },
  { href: '#modeling', label: 'Modeling' },
  { href: '#experience', label: 'Experience' },
  { href: '#publications', label: 'Publications' },
  { href: '#contact', label: 'Contact' },
]
</script>
