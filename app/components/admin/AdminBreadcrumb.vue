<script setup lang="ts">
defineProps<{ items: { label: string, to?: string }[] }>()
const { logout } = useAdminAuth()
</script>

<template>
  <div class="mb-6 flex items-center justify-between gap-4 text-sm">
    <nav aria-label="Ruta">
      <ol class="flex flex-wrap gap-2 text-ink-600">
        <li v-for="(item, index) in items" :key="item.label" class="flex gap-2">
          <NuxtLink v-if="item.to" :to="item.to" class="hover:text-clay-600">{{ item.label }}</NuxtLink>
          <span v-else aria-current="page" class="font-bold text-ink-900">{{ item.label }}</span>
          <span v-if="index < items.length - 1" aria-hidden="true">/</span>
        </li>
      </ol>
    </nav>
    <button type="button" class="cursor-pointer text-ink-600 underline" @click="logout">Cerrar sesión</button>
  </div>
</template>
