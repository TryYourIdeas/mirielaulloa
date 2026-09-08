<script setup lang="ts">
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();
</script>

<template>
  <section id="journey" class="relative overflow-hidden bg-sand-50">
    <div aria-hidden="true" class="pointer-events-none absolute top-24 -right-40 h-[420px] w-[420px] rounded-full bg-clay-200/30 blur-[110px]" />
    <div class="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <!-- header -->
      <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <Reveal>
            <Kicker>{{ t.journey.kicker }}</Kicker>
            <SectionTitle>{{ t.journey.title }}</SectionTitle>
          </Reveal>
        </div>
        <div class="lg:col-span-5">
          <Reveal :delay="120">
            <p class="max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto">{{ t.journey.intro }}</p>
          </Reveal>
        </div>
      </div>

      <div class="mt-16 grid gap-14 lg:grid-cols-12">
        <!-- ——— Timeline ——— -->
        <ol class="relative space-y-10 lg:col-span-7">
          <span
            aria-hidden="true"
            class="absolute top-2 bottom-2 left-[22px] w-px bg-gradient-to-b from-clay-500 via-sand-300 to-transparent"
          />
          <Reveal
            v-for="(step, i) in t.journey.steps"
            :key="step.period"
            as="li"
            :delay="i * 100"
            class="relative pl-16"
          >
            <span class="absolute top-1 left-0 grid h-11 w-11 place-items-center rounded-full border-2 border-clay-500 bg-sand-50 text-lg shadow-md shadow-clay-500/20">
              {{ step.flag }}
            </span>
            <article
              class="rounded-[1.8rem] border border-sand-300/80 bg-sand-50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/8 sm:p-8"
            >
              <div class="flex flex-wrap items-center gap-3">
                <span class="rounded-full bg-ink-800 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.16em] text-sand-50 uppercase">
                  {{ step.period }}
                </span>
              </div>
              <h3 class="mt-4 font-display text-2xl font-semibold tracking-tight text-ink-900">
                {{ step.role }}
              </h3>
              <p class="mt-1 text-[14px] font-bold text-clay-600">{{ step.org }}</p>
              <p class="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-500">
                <PinIcon class="h-3.5 w-3.5 text-clay-500" />
                {{ step.place }}
              </p>

              <div v-if="step.highlights.length > 0" class="mt-5 space-y-3">
                <div
                  v-for="h in step.highlights"
                  :key="h.title"
                  class="flex gap-3.5 rounded-2xl bg-sand-100/90 p-4 ring-1 ring-sand-300/70 transition-colors duration-300 hover:ring-clay-400/60"
                >
                  <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-clay-500/10 text-lg">
                    {{ h.icon }}
                  </span>
                  <div class="min-w-0">
                    <h4 class="text-[14.5px] leading-snug font-bold text-ink-900">{{ h.title }}</h4>
                    <p class="mt-1 text-[12.5px] leading-relaxed text-ink-600">{{ h.copy }}</p>
                  </div>
                </div>
              </div>

              <ul class="mt-5 grid gap-x-6 gap-y-2.5 border-t border-dashed border-sand-300 pt-5 sm:grid-cols-2">
                <li
                  v-for="p in step.points"
                  :key="p"
                  class="flex items-start gap-2.5 text-[13.5px] leading-snug font-semibold text-ink-800"
                >
                  <span class="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-moss-500/15 text-moss-600">
                    <CheckDot class="h-3 w-3" />
                  </span>
                  {{ p }}
                </li>
              </ul>
            </article>
          </Reveal>
        </ol>

        <!-- ——— Side visual ——— -->
        <div class="lg:col-span-5">
          <div class="lg:sticky lg:top-28">
            <Reveal :delay="140">
              <figure class="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-900/15">
                <img
                  src="/images/outcrop.jpg"
                  :alt="t.journey.imageCaption"
                  loading="lazy"
                  class="aspect-[4/3.4] w-full object-cover"
                />
                <figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent px-6 pt-16 pb-5 text-[13px] font-semibold text-sand-100">
                  {{ t.journey.imageCaption }}
                </figcaption>
              </figure>
            </Reveal>
            <Reveal :delay="220">
              <blockquote class="mt-6 rounded-[1.8rem] border border-gold-400/40 bg-gold-300/15 p-7">
                <p class="font-display text-xl leading-relaxed font-medium text-ink-900 italic">
                  “{{ t.contact.final.title }}”
                </p>
                <footer class="mt-3 text-[12.5px] font-bold tracking-wide text-ink-500">
                  Miriela Ulloa Santana — {{ t.footer.tagline }}
                </footer>
              </blockquote>
            </Reveal>
          </div>
        </div>
      </div>

      <!-- ——— Publications ——— -->
      <div id="publications" class="mt-24 scroll-mt-28 border-t border-sand-200 pt-16">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div class="lg:col-span-7">
            <Reveal>
              <Kicker tone="gold">{{ t.journey.pubsKicker }}</Kicker>
              <SectionTitle>{{ t.journey.pubsTitle }}</SectionTitle>
            </Reveal>
          </div>
          <div class="lg:col-span-5">
            <Reveal :delay="120">
              <p class="max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto">{{ t.journey.pubsIntro }}</p>
            </Reveal>
          </div>
        </div>

        <ol class="mt-10 divide-y divide-sand-300/80 border-y border-sand-300/80">
          <Reveal
            v-for="(pub, i) in t.journey.pubs"
            :key="`${pub.url}-${i}`"
            as="li"
            :delay="i * 60"
          >
            <a
              :href="pub.url"
              target="_blank"
              rel="noreferrer"
              class="group grid items-center gap-4 py-6 transition-all duration-300 sm:grid-cols-[auto_1fr_auto] sm:gap-7 sm:px-3"
            >
              <span class="hidden font-display text-2xl font-light text-sand-400 transition-colors group-hover:text-clay-500 sm:block">
                {{ String(i + 1).padStart(2, "0") }}
              </span>
              <span>
                <span class="block font-display text-[16.5px] leading-snug font-semibold text-ink-900 transition-colors group-hover:text-clay-600 sm:text-lg">
                  {{ pub.title }}
                </span>
                <span class="mt-1.5 block text-[12.5px] font-extrabold tracking-[0.12em] text-ink-500 uppercase">
                  {{ pub.venue }}
                </span>
              </span>
              <span class="grid h-11 w-11 place-items-center justify-self-start rounded-full border border-sand-300 text-ink-500 transition-all duration-300 group-hover:border-clay-500 group-hover:bg-clay-500 group-hover:text-sand-50 sm:justify-self-end">
                <ArrowUpRight />
              </span>
            </a>
          </Reveal>
        </ol>
      </div>
    </div>
  </section>
</template>
