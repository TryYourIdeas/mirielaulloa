<script setup lang="ts">
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();
</script>

<template>
  <section class="relative bg-sand-100/70">
    <!-- ——— Marquee strip ——— -->
    <div class="overflow-hidden border-y border-ink-900/10 bg-ink-900 py-4">
      <div class="flex w-max animate-marquee items-center gap-8 whitespace-nowrap will-change-transform">
        <template v-for="copy in [0, 1]" :key="copy">
          <div class="flex items-center gap-8" :aria-hidden="copy === 1 ? 'true' : undefined">
            <span class="text-[12px] font-extrabold tracking-[0.3em] text-sand-50 uppercase">
              {{ t.tools.stripLabel }}
            </span>
            <template v-for="(item, i) in t.tools.stripItems" :key="i">
              <span class="flex items-center gap-8">
                <span class="text-[12px] font-bold tracking-[0.2em] text-sand-300/80 uppercase">
                  {{ item }}
                </span>
                <span class="text-clay-400">◆</span>
              </span>
            </template>
          </div>
        </template>
      </div>
    </div>

    <!-- ——— Tools grid ——— -->
    <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div class="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div class="lg:col-span-5">
          <Reveal>
            <Kicker>{{ t.tools.kicker }}</Kicker>
            <SectionTitle>{{ t.tools.title }}</SectionTitle>
          </Reveal>
          <Reveal :delay="120">
            <p class="mt-6 max-w-md text-[17px] leading-relaxed text-ink-600">{{ t.tools.intro }}</p>
          </Reveal>
        </div>

        <div class="lg:col-span-7">
          <ul class="grid gap-4 sm:grid-cols-2">
            <Reveal
              v-for="(item, i) in t.tools.items"
              :key="item.name"
              as="li"
              :delay="i * 70"
              class="group rounded-3xl border border-sand-300/70 bg-sand-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/60 hover:shadow-xl hover:shadow-ink-900/8"
            >
              <div class="mb-4 flex items-center justify-between">
                <span class="font-display text-lg font-semibold text-ink-900">{{ item.name }}</span>
                <span class="grid h-9 w-9 place-items-center rounded-full bg-clay-500/10 font-display text-sm font-semibold text-clay-600 transition-colors group-hover:bg-clay-500 group-hover:text-sand-50">
                  {{ String(i + 1).padStart(2, "0") }}
                </span>
              </div>
              <p class="text-sm leading-relaxed text-ink-600">{{ item.copy }}</p>
            </Reveal>
          </ul>
        </div>
      </div>
    </div>
  </section>
</template>
