<script setup lang="ts">
import { cn } from "~/lib/cn";
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();

const TILES = [
  "bg-clay-500/15 ring-clay-400/40",
  "bg-gold-500/15 ring-gold-400/40",
  "bg-moss-500/15 ring-moss-400/40",
  "bg-clay-300/15 ring-gold-300/40",
];
</script>

<template>
  <section
    id="ai"
    class="grain relative scroll-mt-24 overflow-hidden border-y border-white/5 bg-ink-950 text-sand-100"
  >
    <!-- decor -->
    <TopoBackground tone="white" className="opacity-[0.45]" />
    <span
      aria-hidden="true"
      class="pointer-events-none absolute top-6 right-4 font-display text-[11rem] leading-none font-semibold text-white/[0.04] select-none sm:right-10 sm:text-[16rem]"
    >
      02
    </span>
    <div aria-hidden="true" class="pointer-events-none absolute -top-32 -right-24 h-[440px] w-[440px] rounded-full bg-gold-500/10 blur-[120px]" />
    <div aria-hidden="true" class="pointer-events-none absolute -bottom-28 -left-28 h-[380px] w-[380px] rounded-full bg-clay-500/15 blur-[110px]" />

    <div class="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36">
      <!-- ——— Header + visual ——— -->
      <div class="grid items-center gap-12 lg:grid-cols-12">
        <div class="lg:col-span-7">
          <Reveal>
            <Kicker tone="light">{{ t.ia.kicker }}</Kicker>
            <SectionTitle light>{{ t.ia.title }}</SectionTitle>
          </Reveal>
          <Reveal :delay="130">
            <p class="mt-7 max-w-2xl text-[17px] leading-relaxed text-sand-200/90">{{ t.ia.lead }}</p>
          </Reveal>
        </div>

        <div class="lg:col-span-5">
          <Reveal :delay="200" class="relative mx-auto max-w-[480px]">
            <figure class="group relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-950/60 ring-1 ring-white/10">
              <img
                src="/images/ai-geology.jpg"
                :alt="t.ia.imageCaption"
                loading="lazy"
                class="aspect-[4/3.1] w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span
                class="absolute top-4 left-4 rounded-full border border-white/15 bg-ink-950/80 px-4 py-2 text-[10.5px] font-extrabold tracking-[0.18em] text-gold-300 uppercase backdrop-blur"
              >
                {{ t.ia.badge }}
              </span>
              <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent px-5 pt-14 pb-4 text-[13px] font-semibold text-sand-200">
                {{ t.ia.imageCaption }}
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      <!-- ——— Service cards ——— -->
      <div class="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        <Reveal
          v-for="(item, i) in t.ia.items"
          :key="item.title"
          as="article"
          :delay="i * 90"
          class="group flex flex-col rounded-[1.8rem] border border-white/10 bg-white/[0.045] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/40 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-ink-950/50"
        >
          <span
            :class="
              cn(
                'mb-5 grid h-14 w-14 place-items-center rounded-2xl text-[26px] ring-1 transition-transform duration-300 group-hover:scale-110',
                TILES[i % TILES.length],
              )
            "
          >
            {{ item.icon }}
          </span>
          <h3 class="font-display text-[21px] leading-tight font-semibold text-sand-50">
            {{ item.title }}
          </h3>
          <p class="mt-2.5 text-[13.5px] leading-relaxed text-sand-300/85">{{ item.copy }}</p>
          <ul class="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5">
            <li
              v-for="p in item.points"
              :key="p"
              class="flex items-start gap-2.5 text-[12.5px] leading-snug font-semibold text-sand-200/90"
            >
              <span class="mt-[2px] grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300">
                <CheckDot class="h-3 w-3" />
              </span>
              {{ p }}
            </li>
          </ul>
        </Reveal>
      </div>

      <!-- ——— Formula banner ——— -->
      <Reveal :delay="120">
        <div class="relative mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-12 text-center">
          <div
            aria-hidden="true"
            class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent"
          />
          <p class="mb-6 text-[11px] font-extrabold tracking-[0.32em] text-sand-400 uppercase">
            {{ t.ia.formulaLabel }}
          </p>
          <p class="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-6">
            <template v-for="(word, i) in t.ia.formulaWords" :key="word">
              <span class="flex items-center gap-x-5 sm:gap-x-6">
                <span v-if="i > 0" aria-hidden="true" class="font-display text-3xl font-light text-clay-500 sm:text-4xl">
                  +
                </span>
                <span
                  :class="
                    cn(
                      'font-display text-3xl font-medium tracking-tight sm:text-4xl lg:text-[44px]',
                      word === 'AI'
                        ? 'text-gold-300 italic'
                        : i === t.ia.formulaWords.length - 1
                          ? 'text-clay-300'
                          : 'text-sand-50',
                    )
                  "
                >
                  {{ word }}
                </span>
              </span>
            </template>
          </p>
        </div>
      </Reveal>
    </div>
  </section>
</template>
