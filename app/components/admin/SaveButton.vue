<script setup lang="ts">
import type { SaveState } from '~/composables/useSaveState'

defineProps<{ state: SaveState }>()

const LABELS: Record<SaveState, string> = { unchanged: 'Guardar', modified: 'Guardar', saving: 'Guardando…', saved: 'Guardado' }
</script>

<template>
  <button type="submit" :class="adminButton" :disabled="state !== 'modified'">
    {{ LABELS[state] }}
  </button>
</template>
