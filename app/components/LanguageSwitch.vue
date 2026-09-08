<script setup lang="ts">
import { cn } from "~/lib/cn";
import { useI18n } from "../composables/useI18n";

withDefaults(defineProps<{ dark?: boolean }>(), { dark: false });

const { lang, setLang } = useI18n();

const LANGS = [
  { id: "en", label: "EN" },
  { id: "es", label: "ES" },
  { id: "pt", label: "PT" },
] as const;
</script>

<template>
  <div
    role="tablist"
    aria-label="Language"
    :class="
      cn(
        'inline-flex items-center gap-0.5 rounded-full border p-1 text-[11px] font-bold tracking-widest uppercase',
        dark
          ? 'border-white/15 bg-white/5 text-sand-200'
          : 'border-sand-300 bg-sand-100 text-ink-600',
      )
    "
  >
    <button
      v-for="l in LANGS"
      :key="l.id"
      role="tab"
      type="button"
      :aria-selected="lang === l.id"
      :class="
        cn(
          'cursor-pointer rounded-full px-3 py-1.5 transition-all duration-300',
          lang === l.id
            ? dark
              ? 'bg-clay-500 text-sand-50 shadow-sm'
              : 'bg-ink-800 text-sand-50 shadow-sm'
            : 'hover:text-ink-950',
        )
      "
      @click="setLang(l.id)"
    >
      {{ l.label }}
    </button>
  </div>
</template>
