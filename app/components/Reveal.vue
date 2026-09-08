<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { cn } from "~/lib/cn";

const props = withDefaults(
  defineProps<{ delay?: number; as?: string }>(),
  { delay: 0, as: "div" },
);

const visible = ref(false);
const el = ref<HTMLElement | null>(null);
let observer: IntersectionObserver | null = null;

onMounted(() => {
  const node = el.value;
  if (!node) {
    visible.value = true;
    return;
  }
  if (typeof window === "undefined" || !("IntersectionObserver" in window)) {
    visible.value = true;
    return;
  }
  observer = new IntersectionObserver(
    (entries) => {
      const entry = entries[0];
      if (entry?.isIntersecting) {
        visible.value = true;
        observer?.disconnect();
      }
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );
  observer.observe(node);
});

onBeforeUnmount(() => observer?.disconnect());
</script>

<template>
  <component
    :is="props.as"
    ref="el"
    :class="cn('reveal', { 'is-visible': visible })"
    :style="{ '--reveal-delay': `${props.delay}ms` }"
  >
    <slot />
  </component>
</template>
