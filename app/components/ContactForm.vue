<script setup lang="ts">
import { reactive, ref } from "vue";
import { $fetch } from "ofetch";
import { useI18n } from "../composables/useI18n";

const { t } = useI18n();

type Status = "idle" | "sending" | "success" | "error";

const form = reactive({ name: "", email: "", message: "" });
const status = ref<Status>("idle");

async function submit() {
  if (status.value === "sending") return;
  status.value = "sending";
  try {
    await $fetch("/api/contact", { method: "POST", body: { ...form } });
    status.value = "success";
    form.name = "";
    form.email = "";
    form.message = "";
  } catch {
    status.value = "error";
  }
}
</script>

<template>
  <div
    id="contact-form"
    class="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur sm:p-9 lg:p-10"
  >
    <div
      aria-hidden="true"
      class="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-gold-400/10 blur-[80px]"
    />
    <div class="relative">
      <div class="flex items-start gap-4">
        <span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-clay-500/15 text-2xl ring-1 ring-clay-400/40">
          ✉️
        </span>
        <div>
          <h3 class="font-display text-2xl leading-tight font-semibold text-sand-50 sm:text-[26px]">
            {{ t.contact.form.title }}
          </h3>
          <p class="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-sand-300/85">
            {{ t.contact.form.intro }}
          </p>
        </div>
      </div>

      <form class="mt-8" @submit.prevent="submit">
        <div class="grid gap-5 sm:grid-cols-2">
          <div class="flex flex-col gap-2">
            <label for="contact-name" class="text-[11px] font-extrabold tracking-[0.18em] text-sand-300 uppercase">
              {{ t.contact.form.name }}
            </label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              name="name"
              autocomplete="name"
              required
              :placeholder="t.contact.form.namePlaceholder"
              class="w-full rounded-2xl border border-white/12 bg-ink-950/50 px-4 py-3 text-[15px] font-medium text-sand-50 placeholder:text-sand-400/50 transition-all outline-none focus:border-clay-400/70 focus:ring-2 focus:ring-clay-400/20"
            >
          </div>
          <div class="flex flex-col gap-2">
            <label for="contact-email" class="text-[11px] font-extrabold tracking-[0.18em] text-sand-300 uppercase">
              {{ t.contact.form.email }}
            </label>
            <input
              id="contact-email"
              v-model="form.email"
              type="email"
              name="email"
              autocomplete="email"
              required
              :placeholder="t.contact.form.emailPlaceholder"
              class="w-full rounded-2xl border border-white/12 bg-ink-950/50 px-4 py-3 text-[15px] font-medium text-sand-50 placeholder:text-sand-400/50 transition-all outline-none focus:border-clay-400/70 focus:ring-2 focus:ring-clay-400/20"
            >
          </div>
        </div>

        <div class="mt-5 flex flex-col gap-2">
          <label for="contact-message" class="text-[11px] font-extrabold tracking-[0.18em] text-sand-300 uppercase">
            {{ t.contact.form.message }}
          </label>
          <textarea
            id="contact-message"
            v-model="form.message"
            name="message"
            required
            rows="5"
            :placeholder="t.contact.form.messagePlaceholder"
            class="w-full resize-y rounded-2xl border border-white/12 bg-ink-950/50 px-4 py-3 text-[15px] font-medium text-sand-50 placeholder:text-sand-400/50 transition-all outline-none focus:border-clay-400/70 focus:ring-2 focus:ring-clay-400/20"
          />
        </div>

        <div class="mt-7 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            :disabled="status === 'sending'"
            class="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-clay-600 px-8 py-3.5 text-sm font-bold text-sand-50 shadow-lg shadow-clay-600/25 transition-all duration-300 hover:bg-clay-500 hover:shadow-clay-500/30 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {{ status === "sending" ? t.contact.form.sending : t.contact.form.send }}
          </button>

          <p
            v-if="status === 'success'"
            role="status"
            class="inline-flex items-center gap-2 rounded-full border border-moss-400/30 bg-moss-500/15 px-4 py-2 text-[13px] font-semibold text-moss-300"
          >
            {{ t.contact.form.success }}
          </p>
          <p
            v-else-if="status === 'error'"
            role="alert"
            class="inline-flex items-center gap-2 rounded-full border border-clay-400/40 bg-clay-500/15 px-4 py-2 text-[13px] font-semibold text-clay-300"
          >
            {{ t.contact.form.error }}
          </p>
        </div>
      </form>
    </div>
  </div>
</template>
