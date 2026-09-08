<script setup lang="ts">
import { computed, useAttrs } from "vue";
import { cn } from "~/lib/cn";

const attrs = useAttrs();
const cls = computed(() =>
  cn("h-3.5 w-3.5", typeof attrs.class === "string" ? attrs.class : ""),
);
</script>

<template>
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="2.6"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    :class="cls"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
</template>
