<script setup lang="ts">
import { computed, ref } from "vue";
import { cn } from "~/lib/cn";
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();

type CatId = "all" | "mapping" | "gis" | "modeling" | "data" | "research";

const active = ref<CatId>("all");

const items = computed(() =>
  active.value === "all"
    ? t.value.areas.items
    : t.value.areas.items.filter((it) => it.cat === active.value),
);

function select(id: string) {
  active.value = id as CatId;
}
</script>

<template>
  <section id="areas" class="relative border-t border-sand-200 bg-sand-50">
    <TopoBackground tone="sand" />
    <div class="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32">
      <!-- header -->
      <div class="grid gap-8 lg:grid-cols-12 lg:items-end">
        <div class="lg:col-span-7">
          <Reveal>
            <Kicker>{{ t.areas.kicker }}</Kicker>
            <SectionTitle>{{ t.areas.title }}</SectionTitle>
          </Reveal>
        </div>
        <div class="lg:col-span-5">
          <Reveal :delay="120">
            <p class="max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto">{{ t.areas.intro }}</p>
          </Reveal>
        </div>
      </div>

      <!-- chips -->
      <Reveal :delay="160">
        <div role="tablist" :aria-label="t.areas.title" class="mt-10 flex flex-wrap gap-2.5">
          <button
            v-for="chip in t.areas.chips"
            :key="chip.id"
            role="tab"
            type="button"
            :aria-selected="active === chip.id"
            :class="
              cn(
                'cursor-pointer rounded-full border px-5 py-2.5 text-[12.5px] font-bold tracking-wide transition-all duration-300',
                active === chip.id
                  ? 'border-ink-800 bg-ink-800 text-sand-50 shadow-md shadow-ink-900/20'
                  : 'border-sand-300 bg-sand-50 text-ink-700 hover:-translate-y-0.5 hover:border-clay-500 hover:text-clay-600',
              )
            "
            @click="select(chip.id)"
          >
            {{ chip.label }}
          </button>
        </div>
      </Reveal>

      <!-- cards -->
      <div class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        <Reveal
          v-for="(item, i) in items"
          :key="`${active}-${item.title}`"
          as="article"
          :delay="i * 80"
          class="group relative flex flex-col overflow-hidden rounded-[1.8rem] border border-sand-300/80 bg-sand-50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-clay-400/70 hover:shadow-2xl hover:shadow-ink-900/10"
        >
          <span
            aria-hidden="true"
            class="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-clay-500/8 transition-transform duration-500 group-hover:scale-[2.2]"
          />
          <div class="mb-5 flex items-center justify-between">
            <span class="grid h-12 w-12 place-items-center rounded-2xl bg-sand-100 text-2xl shadow-inner ring-1 ring-sand-300/70">
              {{ item.icon }}
            </span>
            <span class="rounded-full bg-ink-800/5 px-3.5 py-1.5 text-[10.5px] font-extrabold tracking-[0.14em] text-ink-600 uppercase">
              {{ t.areas.chips.find((c) => c.id === item.cat)?.label }}
            </span>
          </div>
          <h3 class="font-display text-[22px] font-semibold tracking-tight text-ink-900">
            {{ item.title }}
          </h3>
          <p class="mt-2.5 text-[14px] leading-relaxed text-ink-600">{{ item.copy }}</p>
          <ul class="mt-5 flex flex-col gap-2.5 border-t border-dashed border-sand-300 pt-5">
            <li
              v-for="p in item.points"
              :key="p"
              class="flex items-start gap-2.5 text-[13.5px] font-semibold text-ink-800"
            >
              <span class="mt-[3px] grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-clay-500/12 text-clay-600">
                <CheckDot class="h-3 w-3" />
              </span>
              {{ p }}
            </li>
          </ul>
        </Reveal>
      </div>
    </div>
  </section>
</template>
