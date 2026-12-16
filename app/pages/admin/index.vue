<script setup lang="ts">
definePageMeta({ middleware: 'admin-auth' })
await navigateTo('/admin/articles', { replace: true })
</script>

<template>
  <div />
</template>
