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
    <path d="M9 20 3 17V7l6 3V4l12-2v13l-9 4v-9l9-4" />
  </svg>
</template>
