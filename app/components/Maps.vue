<script setup lang="ts">
import { LINKS } from "../lib/content";
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();
</script>

<template>
  <section id="maps" class="relative border-t border-sand-200 bg-sand-100/60">
    <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <Reveal>
            <Kicker tone="gold">{{ t.maps.kicker }}</Kicker>
            <SectionTitle>{{ t.maps.title }}</SectionTitle>
          </Reveal>
        </div>
        <div class="lg:col-span-5">
          <Reveal :delay="120">
            <p class="max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto">{{ t.maps.intro }}</p>
          </Reveal>
        </div>
      </div>

      <div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Reveal v-for="(m, i) in t.maps.items" :key="m.title" :delay="(i % 3) * 90">
          <a
            :href="LINKS.spatialnode"
            target="_blank"
            rel="noreferrer"
            class="group block overflow-hidden rounded-[1.8rem] border border-sand-300/70 bg-sand-50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink-900/12"
          >
            <div class="relative overflow-hidden">
              <img
                :src="m.img"
                :alt="m.title"
                loading="lazy"
                class="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />
              <span class="absolute top-3.5 right-3.5 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-ink-900/80 text-sand-50 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                <ArrowUpRight />
              </span>
              <span class="absolute bottom-3.5 left-3.5 rounded-full bg-sand-50/90 px-3.5 py-1.5 text-[10.5px] font-extrabold tracking-[0.14em] text-ink-800 uppercase shadow backdrop-blur">
                {{ m.tag }}
              </span>
            </div>
            <div class="flex items-center justify-between gap-3 px-6 py-5">
              <h3 class="font-display text-lg leading-snug font-semibold text-ink-900 transition-colors group-hover:text-clay-600">
                {{ m.title }}
              </h3>
              <span aria-hidden="true" class="h-px w-8 shrink-0 bg-sand-300 transition-all duration-500 group-hover:w-14 group-hover:bg-clay-500" />
            </div>
          </a>
        </Reveal>
      </div>

      <Reveal :delay="150">
        <div class="mt-12 flex justify-center">
          <a
            :href="LINKS.spatialnode"
            target="_blank"
            rel="noreferrer"
            class="group inline-flex items-center gap-2.5 rounded-full border-2 border-ink-800/20 px-7 py-3.5 text-sm font-bold text-ink-900 transition-all duration-300 hover:border-clay-500 hover:bg-clay-500 hover:text-sand-50"
          >
            {{ t.maps.open }}
            <ArrowUpRight class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>
      </Reveal>
    </div>
  </section>
</template>
