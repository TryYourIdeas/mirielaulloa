<script setup lang="ts">
import { computed } from "vue";
import { LINKS } from "../lib/content";
import { useI18n } from "../composables/useI18n";

const { t, lang } = useI18n();

const year = new Date().getFullYear();

const waLink = computed(
  () => `${LINKS.whatsapp}?text=${encodeURIComponent(t.value.contact.waMessage)}`,
);

const subs = {
  linkedin: {
    es: "Perfil profesional",
    en: "Professional profile",
    pt: "Perfil profissional",
  },
  spatialnode: {
    es: "Portafolio de mapas",
    en: "Map portfolio",
    pt: "Portfólio de mapas",
  },
  website: {
    es: "Sitio actual",
    en: "Current website",
    pt: "Site atual",
  },
} as const;

function sub(key: keyof typeof subs): string {
  return subs[key][lang.value];
}
</script>

<template>
  <section
    id="contact"
    class="grain relative scroll-mt-20 overflow-hidden rounded-t-[3rem] bg-ink-950 text-sand-100"
  >
    <TopoBackground tone="white" className="opacity-[0.5]" />
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-clay-500/15 blur-[130px]"
    />

    <div class="relative mx-auto max-w-7xl px-5 pt-24 pb-10 sm:px-8 lg:pt-32">
      <div class="grid gap-14 lg:grid-cols-12 lg:gap-10">
        <!-- ——— Copy ——— -->
        <div class="lg:col-span-6 xl:col-span-7">
          <Reveal>
            <Kicker tone="light">{{ t.contact.kicker }}</Kicker>
            <h2 class="font-display text-4xl leading-[1.04] font-medium tracking-tight text-sand-50 text-balance sm:text-6xl">
              {{ t.contact.title }}
            </h2>
          </Reveal>
          <Reveal :delay="130">
            <p class="mt-7 max-w-xl text-[17px] leading-relaxed text-sand-200/90">
              {{ t.contact.lead }}
            </p>
          </Reveal>
          <Reveal :delay="210">
            <div class="mt-8 flex flex-wrap items-center gap-4">
              <span class="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-5 py-2.5 text-[12px] font-extrabold tracking-[0.2em] text-gold-300 uppercase">
                {{ t.contact.langs }}
              </span>
              <span class="text-[13px] font-semibold text-sand-300/80">⏱ {{ t.contact.emailHint }}</span>
            </div>
          </Reveal>
          <Reveal :delay="280">
            <div class="mt-10 hidden lg:block">
              <LanguageSwitch dark />
            </div>
          </Reveal>
        </div>

        <!-- ——— Link cards ——— -->
        <div class="flex flex-col gap-4 lg:col-span-6 xl:col-span-5">
          <Reveal>
            <a
              :href="LINKS.linkedin"
              target="_blank"
              rel="noreferrer"
              class="group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"
            >
              <span class="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-clay-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <LinkedInIcon class="h-6 w-6" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]">LinkedIn</span>
                <span class="block text-[13px] font-semibold text-sand-300/80">{{ sub("linkedin") }}</span>
              </span>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50">
                <ArrowUpRight />
              </span>
            </a>
          </Reveal>

          <Reveal :delay="100">
            <a
              :href="waLink"
              target="_blank"
              rel="noreferrer"
              class="group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"
            >
              <span class="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-[#25d366] text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <WhatsAppIcon class="h-6 w-6" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]">WhatsApp</span>
                <span class="block text-[13px] font-semibold text-sand-300/80">{{ LINKS.whatsappDisplay }}</span>
              </span>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50">
                <ArrowUpRight />
              </span>
            </a>
          </Reveal>

          <Reveal :delay="200">
            <a
              :href="LINKS.spatialnode"
              target="_blank"
              rel="noreferrer"
              class="group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"
            >
              <span class="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-gold-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <SpatialNodeIcon class="h-6 w-6" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]">SpatialNode</span>
                <span class="block text-[13px] font-semibold text-sand-300/80">{{ sub("spatialnode") }}</span>
              </span>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50">
                <ArrowUpRight />
              </span>
            </a>
          </Reveal>

          <Reveal :delay="300">
            <a
              :href="LINKS.website"
              target="_blank"
              rel="noreferrer"
              class="group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"
            >
              <span class="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-moss-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110">
                <WebsiteIcon class="h-6 w-6" />
              </span>
              <span class="min-w-0 flex-1">
                <span class="block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]">{{ t.contact.siteBtn }}</span>
                <span class="block text-[13px] font-semibold text-sand-300/80">{{ sub("website") }}</span>
              </span>
              <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50">
                <ArrowUpRight />
              </span>
            </a>
          </Reveal>
        </div>
      </div>

      <!-- ——— Email form ——— -->
      <Reveal>
        <div class="mt-16 border-t border-white/10 pt-12 lg:pt-14">
          <ContactForm />
        </div>
      </Reveal>

      <!-- ——— Footer ——— -->
      <footer class="mt-20 border-t border-white/10 pt-9">
        <div class="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
          <div class="flex items-center gap-3.5">
            <span class="grid h-11 w-11 place-items-center rounded-full bg-clay-500 font-display text-lg font-semibold text-sand-50">
              M
            </span>
            <div>
              <p class="font-display text-[15px] font-semibold text-sand-50">Miriela Ulloa Santana</p>
              <p class="text-[11px] font-bold tracking-[0.18em] text-sand-300/70 uppercase">{{ t.footer.tagline }}</p>
            </div>
          </div>

          <p class="text-[13px] text-sand-300/70 italic">
            {{ t.footer.made }} <span aria-hidden="true">☕</span>
          </p>

          <div class="flex items-center gap-5">
            <span class="text-[12.5px] font-semibold text-sand-300/70">
              © {{ year }} · {{ t.footer.rights }}
            </span>
            <a
              href="#top"
              class="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12px] font-bold text-sand-200 transition-all hover:border-clay-400 hover:text-clay-300"
            >
              {{ t.footer.backTop }} ↑
            </a>
          </div>
        </div>
      </footer>
    </div>
  </section>
</template>
