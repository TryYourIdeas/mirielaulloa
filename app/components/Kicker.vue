<script setup lang="ts">
import { cn } from "~/lib/cn";

withDefaults(defineProps<{ tone?: "clay" | "gold" | "light" }>(), {
  tone: "clay",
});
</script>

<template>
  <p
    :class="
      cn(
        'mb-5 flex items-center gap-3 text-[11px] font-extrabold tracking-[0.28em] uppercase',
        tone === 'light'
          ? 'text-sand-200'
          : tone === 'gold'
            ? 'text-gold-600'
            : 'text-clay-600',
      )
    "
  >
    <span
      :class="
        cn(
          'inline-block h-[2px] w-10',
          tone === 'light'
            ? 'bg-clay-400'
            : tone === 'gold'
              ? 'bg-gold-400'
              : 'bg-clay-500',
        )
      "
    />
    <slot />
  </p>
</template>
