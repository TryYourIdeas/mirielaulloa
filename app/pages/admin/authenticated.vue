<script setup lang="ts">
const { fetchSession } = useIamAuth()
const { refresh, isAdminAuthenticated } = useAdminAuth()

// iam redirects here after login; a fresh key per visit so a previous result is never reused.
const { data: iamUser } = await useAsyncData<{ email?: string } | null>(`admin-iam-session-${Date.now()}`, () => fetchSession())
await refresh()

await navigateTo(isAdminAuthenticated.value
  ? '/admin'
  : { path: '/admin/not-authenticated', query: { email: iamUser.value?.email } })
</script>

<template>
  <p class="p-10 text-center text-ink-600">Iniciando sesión…</p>
</template>
