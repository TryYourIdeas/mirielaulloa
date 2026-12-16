<script setup lang="ts">
useHead({ title: 'Admin · Sin acceso', meta: [{ name: 'robots', content: 'noindex' }] })

const route = useRoute()
const email = computed(() => (typeof route.query.email === 'string' ? route.query.email : null))
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-sand-50 px-5">
    <div class="w-full max-w-md rounded-2xl border border-sand-200 bg-white p-8 text-center">
      <h1 class="mb-2 font-display text-3xl text-ink-900">Sin acceso</h1>
      <p class="text-ink-600">Esa cuenta no tiene permiso para administrar el sitio.</p>
      <p v-if="email" class="mt-2 font-bold text-ink-900">{{ email }}</p>
      <NuxtLink to="/admin/login" class="mt-8 inline-block text-clay-600 underline">Volver</NuxtLink>
    </div>
  </main>
</template>
