<script setup lang="ts">
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();
</script>

<template>
  <section id="ways" class="relative overflow-hidden">
    <div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <div class="grid gap-14 lg:grid-cols-12">
        <!-- ——— Sticky intro + visual ——— -->
        <div class="lg:col-span-5">
          <div class="lg:sticky lg:top-28">
            <Reveal>
              <Kicker tone="gold">{{ t.ways.kicker }}</Kicker>
              <SectionTitle>{{ t.ways.title }}</SectionTitle>
            </Reveal>
            <Reveal :delay="120">
              <p class="mt-6 max-w-md text-[17px] leading-relaxed text-ink-600">{{ t.ways.intro }}</p>
            </Reveal>

            <Reveal :delay="200">
              <figure class="group relative mt-10 overflow-hidden rounded-[2rem] shadow-xl shadow-ink-900/15">
                <img
                  src="/images/cores.jpg"
                  :alt="t.ways.imageCaption"
                  class="aspect-[4/3.1] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent px-5 pt-14 pb-4 text-[13px] font-semibold text-sand-100">
                  {{ t.ways.imageCaption }}
                </figcaption>
                <span class="absolute top-4 left-4 rounded-full bg-sand-50/90 px-4 py-2 font-display text-4xl font-semibold text-clay-600 shadow">
                  3
                </span>
              </figure>
            </Reveal>
            <Reveal :delay="280">
              <p class="mt-4 text-center text-[11px] font-extrabold tracking-[0.24em] text-ink-500 uppercase lg:text-left">
                {{ t.ways.miniTitle }}
              </p>
            </Reveal>
          </div>
        </div>

        <!-- ——— Numbered ways ——— -->
        <div class="flex flex-col gap-6 lg:col-span-7">
          <Reveal
            v-for="(way, i) in t.ways.items"
            :key="way.num"
            as="article"
            :delay="i * 110"
            class="group grid gap-6 rounded-[2rem] border border-sand-300/70 bg-sand-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/60 hover:shadow-2xl hover:shadow-ink-900/10 sm:grid-cols-[auto_1fr] sm:p-9"
          >
            <div class="flex flex-row items-center gap-5 sm:flex-col sm:items-start">
              <span class="font-display text-6xl leading-none font-light text-transparent sm:text-7xl [-webkit-text-stroke:1.5px_var(--color-clay-500)]">
                {{ way.num }}
              </span>
              <span class="h-px w-14 bg-sand-300 sm:hidden" />
            </div>
            <div>
              <h3 class="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-[27px]">
                {{ way.title }}
              </h3>
              <p class="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-600">{{ way.copy }}</p>
              <ul class="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                <li
                  v-for="p in way.points"
                  :key="p"
                  class="flex items-start gap-2.5 text-[13.5px] font-semibold text-ink-800"
                >
                  <span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss-500/15 text-moss-600">
                    <CheckDot />
                  </span>
                  {{ p }}
                </li>
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </div>

    <!-- ——— CTA band ——— -->
    <div class="px-5 pb-24 sm:px-8 lg:pb-32">
      <Reveal class="mx-auto max-w-7xl">
        <div
          class="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-clay-600 via-clay-500 to-gold-500 px-7 py-14 text-center shadow-2xl shadow-clay-600/25 sm:px-12 lg:py-20"
        >
          <TopoBackground tone="white" className="opacity-[0.55]" />
          <div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.22),transparent_45%)]" />
          <h2
            class="relative mx-auto max-w-3xl font-display text-3xl leading-tight font-medium text-sand-50 text-balance sm:text-5xl"
          >
            {{ t.ctaBand.title }}
          </h2>
          <p class="relative mx-auto mt-4 max-w-xl text-[15px] font-medium text-clay-100 sm:text-base">
            {{ t.ctaBand.copy }}
          </p>
          <a
            href="#contact"
            class="group relative mt-9 inline-flex items-center gap-3 rounded-full bg-sand-50 px-8 py-4 text-sm font-extrabold text-clay-700 shadow-xl transition-all duration-300 hover:scale-[1.03] hover:bg-sand-100"
          >
            {{ t.ctaBand.btn }}
            <span class="grid h-7 w-7 place-items-center rounded-full bg-clay-500 text-sand-50 transition-transform duration-300 group-hover:translate-y-1">
              <ArrowDown class="h-4 w-4" />
            </span>
          </a>
        </div>
      </Reveal>
    </div>
  </section>
</template>
