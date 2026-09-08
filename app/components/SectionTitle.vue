<script setup lang="ts">
import { cn } from "~/lib/cn";

withDefaults(defineProps<{ light?: boolean }>(), { light: false });
</script>

<template>
  <h2
    :class="
      cn(
        'font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl',
        light ? 'text-sand-50' : 'text-ink-900',
      )
    "
  >
    <slot />
  </h2>
</template>
