<script setup lang="ts">
import { computed } from "vue";
import { LINKS } from "../lib/content";
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();

const waLink = computed(
  () => `${LINKS.whatsapp}?text=${encodeURIComponent(t.value.contact.waMessage)}`,
);
</script>

<template>
  <a
    :href="waLink"
    target="_blank"
    rel="noreferrer"
    :aria-label="t.contact.waSub"
    class="group fixed right-5 bottom-5 z-30 sm:right-7 sm:bottom-7"
  >
    <!-- tooltip -->
    <span
      class="pointer-events-none absolute top-1/2 right-full mr-4 hidden -translate-y-1/2 translate-x-2 rounded-full bg-ink-900 px-4 py-2.5 text-xs font-bold whitespace-nowrap text-sand-50 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block"
    >
      {{ t.contact.waSub }}
    </span>

    <span class="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl shadow-[#25d366]/40 transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-[#25d366]/50 sm:h-16 sm:w-16">
      <span aria-hidden="true" class="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-25" />
      <WhatsAppIcon class="relative h-7 w-7 sm:h-8 sm:w-8" />
    </span>
  </a>
</template>
