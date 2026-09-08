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
    stroke-width="2"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    :class="cls"
  >
    <path d="M12 5v14" />
    <path d="m19 12-7 7-7-7" />
  </svg>
</template>
