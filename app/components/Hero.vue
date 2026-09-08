<script setup lang="ts">
import { computed } from "vue";
import { LINKS } from "../lib/content";
import { useI18n } from "../composables/useI18n";

const { t, lang } = useI18n();

const captionCountries = computed(() =>
  lang.value === "en" ? "Cuba · Chile · Brazil" : "Cuba · Chile · Brasil",
);
</script>

<template>
  <section id="top" class="relative overflow-hidden pt-32 pb-16 sm:pt-40">
    <TopoBackground tone="sand" />
    <!-- glows -->
    <div aria-hidden="true" class="pointer-events-none absolute -top-32 -right-40 h-[480px] w-[480px] rounded-full bg-clay-200/40 blur-[120px]" />
    <div aria-hidden="true" class="pointer-events-none absolute top-1/2 -left-48 h-[380px] w-[380px] rounded-full bg-gold-300/30 blur-[110px]" />

    <div class="relative mx-auto max-w-7xl px-5 sm:px-8">
      <div class="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
        <!-- ——— Copy ——— -->
        <div class="lg:col-span-6 xl:col-span-6">
          <Reveal>
            <div class="mb-7 inline-flex flex-wrap items-center gap-3">
              <span
                class="rounded-full border border-ink-800/15 bg-sand-50/80 px-4 py-2 text-[11px] font-extrabold tracking-[0.24em] text-ink-800 uppercase shadow-sm"
              >
                {{ t.hero.kicker }}
              </span>
              <span class="inline-flex items-center gap-2 rounded-full border border-moss-500/30 bg-moss-500/10 px-3.5 py-2 text-[11px] font-bold text-moss-600">
                <span class="relative flex h-2 w-2">
                  <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss-500 opacity-60" />
                  <span class="relative inline-flex h-2 w-2 rounded-full bg-moss-500" />
                </span>
                {{ t.hero.availability }}
              </span>
            </div>
          </Reveal>

          <Reveal :delay="90">
            <h1
              class="font-display text-[13.5vw] leading-[0.98] font-medium tracking-tight text-ink-950 text-balance sm:text-7xl lg:text-[76px] xl:text-[84px]"
            >
              {{ t.hero.titlePre }}
              <em class="relative text-clay-600 italic">
                {{ t.hero.titleAccent }}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 220 12"
                  class="absolute -bottom-2 left-0 w-full text-gold-400"
                  fill="none"
                >
                  <path d="M3 9c40-6 130-8 214-4" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
                </svg>
              </em>
              {{ t.hero.titlePost }}
            </h1>
          </Reveal>

          <Reveal :delay="180">
            <p class="mt-8 max-w-xl text-[17px] leading-relaxed text-ink-600 sm:text-lg">
              {{ t.hero.lead }}
            </p>
          </Reveal>

          <Reveal :delay="260">
            <div class="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#ai"
                class="group inline-flex items-center gap-2.5 rounded-full bg-ink-800 px-7 py-4 text-sm font-bold text-sand-50 shadow-lg shadow-ink-900/15 transition-all duration-300 hover:bg-clay-600 hover:shadow-clay-500/30"
              >
                {{ t.hero.ctaPrimary }}
                <ArrowUpRight class="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href="#contact"
                class="group inline-flex items-center gap-2.5 rounded-full border-2 border-ink-800/20 bg-transparent px-7 py-[14px] text-sm font-bold text-ink-900 transition-all duration-300 hover:border-clay-500 hover:text-clay-600"
              >
                {{ t.hero.ctaSecondary }}
              </a>
            </div>
          </Reveal>

          <Reveal :delay="340">
            <div class="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] font-semibold text-ink-500">
              <a
                :href="LINKS.linkedin"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-2 transition-colors hover:text-clay-600"
              >
                <LinkedInIcon class="h-[18px] w-[18px]" /> LinkedIn
              </a>
              <a
                :href="LINKS.spatialnode"
                target="_blank"
                rel="noreferrer"
                class="inline-flex items-center gap-2 transition-colors hover:text-clay-600"
              >
                SpatialNode <ArrowUpRight class="h-3.5 w-3.5" />
              </a>
              <span class="hidden items-center gap-2 text-[11px] font-extrabold tracking-[0.2em] uppercase sm:inline-flex">
                <ArrowDown class="h-4 w-4 animate-bounce text-clay-500" />
                {{ t.hero.scroll }}
              </span>
            </div>
          </Reveal>
        </div>

        <!-- ——— Visual ——— -->
        <div class="relative lg:col-span-6">
          <Reveal :delay="200" class="relative mx-auto max-w-[540px]">
            <div aria-hidden="true" class="absolute -inset-4 rotate-2 rounded-[2.8rem] border-2 border-dashed border-clay-400/40" />
            <figure class="relative overflow-hidden rounded-[2.4rem] shadow-2xl shadow-ink-900/25">
              <img
                src="/images/hero-geologist.jpg"
                :alt="t.hero.imageCaption"
                class="aspect-[4/4.6] w-full object-cover"
              />
              <figcaption
                class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 via-ink-950/30 to-transparent px-6 pt-16 pb-5 text-[13px] font-semibold text-sand-100"
              >
                {{ t.hero.imageCaption }} · {{ captionCountries }}
              </figcaption>
            </figure>

            <!-- floating chips -->
            <div class="absolute -top-5 -left-3 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur sm:-left-8">
              <p class="text-[10px] font-extrabold tracking-[0.18em] text-clay-500 uppercase">QGIS · ArcGIS</p>
              <p class="mt-0.5 text-xs font-bold text-ink-800">{{ t.hero.chip1 }}</p>
            </div>
            <div class="absolute top-1/3 -right-3 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur [animation-delay:1.4s] sm:-right-7">
              <p class="text-[10px] font-extrabold tracking-[0.18em] text-gold-600 uppercase">Micromine</p>
              <p class="mt-0.5 text-xs font-bold text-ink-800">{{ t.hero.chip3 }}</p>
            </div>
            <div class="absolute -bottom-6 left-8 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur [animation-delay:2.2s]">
              <p class="text-[10px] font-extrabold tracking-[0.18em] text-moss-600 uppercase">Geoscience ANALYST</p>
              <p class="mt-0.5 text-xs font-bold text-ink-800">{{ t.hero.chip4 }}</p>
            </div>
          </Reveal>
        </div>
      </div>

      <!-- ——— Stats ——— -->
      <Reveal :delay="120">
        <dl class="mt-24 grid grid-cols-2 gap-y-10 border-t-2 border-ink-900/10 pt-10 lg:grid-cols-4">
          <div
            v-for="(s, i) in t.stats"
            :key="i"
            :class="i > 0 ? 'lg:border-l lg:border-ink-900/10 lg:pl-10' : ''"
          >
            <dt class="order-2 mt-2 block text-[13px] font-semibold text-ink-500">{{ s.label }}</dt>
            <dd class="order-1 font-display text-5xl font-medium tracking-tight text-ink-900 sm:text-[54px]">
              {{ s.value }}
            </dd>
          </div>
        </dl>
      </Reveal>
    </div>
  </section>
</template>
