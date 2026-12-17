<script setup lang="ts">
useHead({ title: 'Admin · Iniciar sesión', meta: [{ name: 'robots', content: 'noindex' }] })
</script>

<template>
  <main class="grid min-h-screen place-items-center bg-sand-50 px-5">
    <div class="w-full max-w-md rounded-2xl border border-sand-200 bg-white p-8 text-center">
      <h1 class="mb-2 font-display text-3xl text-ink-900">Administración</h1>
      <p class="mb-8 text-ink-600">Inicia sesión con tu cuenta de tryyourideas ID.</p>
      <!-- A server route, not a page: a plain link so the browser really navigates to it. -->
      <a href="/api/admin/auth/iam/login" class="block rounded-full bg-ink-800 px-6 py-3 font-bold text-sand-50 hover:bg-clay-600">
        Entrar con tryyourideas ID
      </a>
    </div>
  </main>
</template>
