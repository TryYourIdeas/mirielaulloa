<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { cn } from "~/lib/cn";

const attrs = useAttrs();
const cls = computed(() =>
  cn("h-4 w-4", typeof attrs.class === "string" ? attrs.class : ""),
);
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    :class="cls"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 4 5.7 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.7-4-9s1.5-6.4 4-9Z" />
  </svg>
</template>
