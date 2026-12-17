<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import { cn } from "~/lib/cn";
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();
const route = useRoute();
/* Section anchors only exist on the home page; from other pages they lead back to it. */
const base = computed(() => (route.path === "/" ? "" : "/"));

/* Nav entries: label key in t.nav + section anchor. Original linked "#ia",
   but the AI section id is "ai", so the anchor points there. */
const NAV = [
  { labelKey: "areas", href: "#areas" },
  { labelKey: "ia", href: "#ai" },
  { labelKey: "maps", href: "#maps" },
  { labelKey: "journey", href: "#journey" },
  { labelKey: "publications", href: "#publications" },
] as const;

const scrolled = ref(false);
const open = ref(false);

function onScroll() {
  scrolled.value = window.scrollY > 24;
}

onMounted(() => {
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
});

onBeforeUnmount(() => {
  window.removeEventListener("scroll", onScroll);
  document.body.style.overflow = "";
});

watch(open, (isOpen) => {
  document.body.style.overflow = isOpen ? "hidden" : "";
});

function closeMenu() {
  open.value = false;
}
</script>

<template>
  <header
    :class="
      cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-500',
        scrolled
          ? 'border-b border-sand-200/80 bg-sand-50/90 shadow-[0_10px_40px_-24px_rgba(20,35,28,0.35)] backdrop-blur-md'
          : 'bg-transparent',
      )
    "
  >
    <div class="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
      <!-- Logo -->
      <a :href="base || '#top'" class="group flex items-center gap-3" @click="closeMenu">
        <span
          class="grid h-10 w-10 place-items-center rounded-full border border-clay-500/40 bg-clay-500/10 font-display text-lg font-semibold text-clay-600 transition-colors group-hover:bg-clay-500 group-hover:text-sand-50"
        >
          M
        </span>
        <span class="leading-tight">
          <span class="block font-display text-[15px] font-semibold tracking-tight text-ink-900">
            Miriela Ulloa
          </span>
          <span class="block text-[10px] font-bold tracking-[0.22em] text-clay-600 uppercase">
            Geologist · GIS · MSc
          </span>
        </span>
      </a>

      <!-- Desktop nav -->
      <nav class="hidden items-center gap-5 xl:flex xl:gap-6" aria-label="Main">
        <a
          v-for="item in NAV"
          :key="item.href"
          :href="`${base}${item.href}`"
          class="text-[13px] font-bold tracking-wide text-ink-700 transition-colors hover:text-clay-600"
        >
          {{ t.nav[item.labelKey] }}
        </a>
        <NuxtLink
          to="/articles"
          class="text-[13px] font-bold tracking-wide text-ink-700 transition-colors hover:text-clay-600"
        >
          {{ t.nav.articles }}
        </NuxtLink>
        <!-- A page served from public/, so a plain link: the router does not know it. -->
        <a
          href="/insidethestone"
          class="text-[13px] font-bold tracking-wide text-ink-700 transition-colors hover:text-clay-600"
        >
          {{ t.nav.atlas }}
        </a>
        <a
          :href="`${base}#contact`"
          class="rounded-full bg-ink-800 px-5 py-2.5 text-[13px] font-bold text-sand-50 shadow-sm transition-all duration-300 hover:bg-clay-600 hover:shadow-lg hover:shadow-clay-500/25"
        >
          {{ t.nav.hire }}
        </a>
        <LanguageSwitch />
      </nav>

      <!-- Mobile toggle -->
      <div class="flex items-center gap-3 xl:hidden">
        <LanguageSwitch />
        <button
          type="button"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          :aria-expanded="open"
          class="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-sand-300 bg-sand-100"
          @click="open = !open"
        >
          <span class="relative block h-3.5 w-5">
            <span
              :class="
                cn(
                  'absolute left-0 top-0 h-0.5 w-full rounded bg-ink-900 transition-all duration-300',
                  open && 'top-1.5 rotate-45',
                )
              "
            />
            <span
              :class="
                cn(
                  'absolute left-0 top-1.5 h-0.5 w-full rounded bg-ink-900 transition-all duration-300',
                  open && 'opacity-0',
                )
              "
            />
            <span
              :class="
                cn(
                  'absolute left-0 top-3 h-0.5 w-full rounded bg-ink-900 transition-all duration-300',
                  open && 'top-1.5 -rotate-45',
                )
              "
            />
          </span>
        </button>
      </div>
    </div>

    <!-- Mobile menu -->
    <div
      :class="
        cn(
          'fixed inset-0 top-18 z-40 bg-sand-50 transition-all duration-400 xl:hidden',
          open ? 'visible opacity-100' : 'invisible opacity-0',
        )
      "
    >
      <nav
        class="flex h-full flex-col gap-2 overflow-y-auto px-6 pt-6 pb-10"
        aria-label="Mobile"
      >
        <a
          v-for="(item, i) in NAV"
          :key="item.href"
          :href="`${base}${item.href}`"
          :style="{ transitionDelay: open ? `${80 + i * 60}ms` : '0ms' }"
          :class="
            cn(
              'border-b border-sand-200 py-5 font-display text-3xl font-medium text-ink-900 transition-all duration-500 hover:text-clay-600',
              open ? 'translate-x-0 opacity-100' : 'translate-x-6 opacity-0',
            )
          "
          @click="closeMenu"
        >
          <span class="mr-3 text-xs font-bold tracking-widest text-clay-500 align-top">
            0{{ i + 1 }}
          </span>
          {{ t.nav[item.labelKey] }}
        </a>
        <NuxtLink
          to="/articles"
          class="border-b border-sand-200 py-5 font-display text-3xl font-medium text-ink-900 hover:text-clay-600"
          @click="closeMenu"
        >
          {{ t.nav.articles }}
        </NuxtLink>
        <a
          href="/insidethestone"
          class="border-b border-sand-200 py-5 font-display text-3xl font-medium text-ink-900 hover:text-clay-600"
          @click="closeMenu"
        >
          {{ t.nav.atlas }}
        </a>
        <a
          :href="`${base}#contact`"
          class="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-clay-600 px-7 py-4 text-sm font-bold text-sand-50"
          @click="closeMenu"
        >
          {{ t.nav.hire }} →
        </a>
      </nav>
    </div>
  </header>
</template>
