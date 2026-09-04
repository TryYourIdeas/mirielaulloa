# Portfolio Site Clone Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild mirielaulloa.com as a single-page portfolio (Home/GIS/Modeling/Experience/Publications/Contact) in this Nuxt 4 codebase, with placeholder content and a working contact form that forwards to a user-supplied API endpoint.

**Architecture:** `app/pages/index.vue` becomes a dedicated single-page app (Nuxt gives it routing priority over `[...slug].vue` for `/`), composed of small presentational components under `app/components/`, plus a Nitro server route (`server/api/contact.post.ts`) that validates and forwards contact submissions to an externally-configured endpoint.

**Tech Stack:** Nuxt 4, Vue 3 `<script setup>`, Tailwind (`@nuxtjs/tailwindcss`, zero-config), Nitro server routes, Vitest (`test/unit`, `test/nuxt` projects), Playwright (`tests/`).

---

## Reference: spec

See `docs/superpowers/specs/2026-09-04-portfolio-clone-design.md` for full context and rationale.

## Reference: existing files touched

- `nuxt.config.ts` — add `runtimeConfig`
- `.gitignore` — already has `.env*` ignored / `.env.example` allowed (no change needed)

---

### Task 1: Runtime config for the contact endpoint

**Files:**
- Modify: `nuxt.config.ts`
- Create: `.env.example`

- [ ] **Step 1: Add `runtimeConfig` to `nuxt.config.ts`**

Replace the full file with:

```ts
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/content',
    '@nuxt/a11y',
    '@nuxt/icon',
    '@nuxt/image',
    '@nuxt/scripts',
    '@nuxt/test-utils',
    '@comark/nuxt',
    '@nuxtjs/leaflet',
    '@nuxtjs/seo',
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@vueuse/nuxt',
  ],
  devtools: { enabled: true },
  compatibilityDate: '2024-04-03',
  runtimeConfig: {
    contactApiEndpoint: '',
    contactApiKey: '',
  },
})
```

`contactApiEndpoint` and `contactApiKey` are private runtime config (server-only, never sent to
the client since they're not nested under a `public` key). Nuxt automatically lets them be
overridden by the env vars `NUXT_CONTACT_API_ENDPOINT` and `NUXT_CONTACT_API_KEY`.

- [ ] **Step 2: Create `.env.example`**

```
NUXT_CONTACT_API_ENDPOINT=
NUXT_CONTACT_API_KEY=
```

- [ ] **Step 3: Commit**

```bash
git add nuxt.config.ts .env.example
git commit -m "config: add contact API runtime config"
```

---

### Task 2: Contact payload validation (TDD)

**Files:**
- Create: `server/utils/validateContact.ts`
- Test: `test/unit/contact-validation.test.ts`

- [ ] **Step 1: Write the failing test**

Create `test/unit/contact-validation.test.ts`:

```ts
import { describe, expect, it } from 'vitest'
import { validateContactPayload } from '../../server/utils/validateContact'

describe('validateContactPayload', () => {
  it('accepts a valid payload', () => {
    const result = validateContactPayload({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: 'Hello there',
    })

    expect(result).toEqual({ valid: true, errors: [] })
  })

  it('rejects a missing name', () => {
    const result = validateContactPayload({
      name: '',
      email: 'jane@example.com',
      message: 'Hello there',
    })

    expect(result.valid).toBe(false)
    expect(result.errors).toContain('name is required')
  })

  it('rejects an invalid email', () => {
    const result = validateContactPayload({
      name: 'Jane Doe',
      email: 'not-an-email',
      message: 'Hello there',
    })

    expect(result.valid).toBe(false)
    expect(result.errors).toContain('a valid email is required')
  })

  it('rejects a missing message', () => {
    const result = validateContactPayload({
      name: 'Jane Doe',
      email: 'jane@example.com',
      message: '   ',
    })

    expect(result.valid).toBe(false)
    expect(result.errors).toContain('message is required')
  })

  it('rejects a non-object body', () => {
    const result = validateContactPayload(null)

    expect(result.valid).toBe(false)
    expect(result.errors).toEqual(['Request body must be an object'])
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/unit/contact-validation.test.ts`
Expected: FAIL — `Cannot find module '../../server/utils/validateContact'`

- [ ] **Step 3: Write minimal implementation**

Create `server/utils/validateContact.ts`:

```ts
export interface ContactPayload {
  name: string
  email: string
  message: string
}

export interface ValidationResult {
  valid: boolean
  errors: string[]
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContactPayload(body: unknown): ValidationResult {
  const errors: string[] = []

  if (typeof body !== 'object' || body === null) {
    return { valid: false, errors: ['Request body must be an object'] }
  }

  const { name, email, message } = body as Record<string, unknown>

  if (typeof name !== 'string' || name.trim().length === 0) {
    errors.push('name is required')
  }
  if (typeof email !== 'string' || !EMAIL_PATTERN.test(email)) {
    errors.push('a valid email is required')
  }
  if (typeof message !== 'string' || message.trim().length === 0) {
    errors.push('message is required')
  }

  return { valid: errors.length === 0, errors }
}
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/unit/contact-validation.test.ts`
Expected: PASS (5 tests)

- [ ] **Step 5: Commit**

```bash
git add server/utils/validateContact.ts test/unit/contact-validation.test.ts
git commit -m "feat: add contact payload validation"
```

---

### Task 3: Contact API server route

**Files:**
- Create: `server/api/contact.post.ts`

- [ ] **Step 1: Write the implementation**

```ts
import { validateContactPayload } from '../utils/validateContact'

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  const { valid, errors } = validateContactPayload(body)

  if (!valid) {
    throw createError({ statusCode: 400, statusMessage: errors.join(', ') })
  }

  const config = useRuntimeConfig()

  if (!config.contactApiEndpoint) {
    throw createError({ statusCode: 500, statusMessage: 'Contact endpoint is not configured' })
  }

  try {
    await $fetch(config.contactApiEndpoint, {
      method: 'POST',
      headers: config.contactApiKey
        ? { Authorization: `Bearer ${config.contactApiKey}` }
        : undefined,
      body,
    })
  } catch {
    throw createError({ statusCode: 502, statusMessage: 'Failed to deliver message' })
  }

  return { ok: true }
})
```

There's no dedicated automated test for this route (it's a thin wrapper around
`validateContactPayload`, already tested in Task 2, plus a network call). It's covered
end-to-end by the Playwright test in Task 12, and by manual verification in Task 13.

- [ ] **Step 2: Commit**

```bash
git add server/api/contact.post.ts
git commit -m "feat: add contact API server route"
```

---

### Task 4: AppNav component (TDD)

**Files:**
- Create: `app/components/AppNav.vue`
- Test: `test/nuxt/app-nav.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import AppNav from '~/components/AppNav.vue'

describe('AppNav', () => {
  it('renders a link for every section', async () => {
    const component = await mountSuspended(AppNav)

    for (const label of ['GIS', 'Modeling', 'Experience', 'Publications', 'Contact']) {
      expect(component.text()).toContain(label)
    }
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/nuxt/app-nav.test.ts`
Expected: FAIL — cannot resolve `~/components/AppNav.vue`

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <header class="fixed inset-x-0 top-0 z-50 border-b border-gray-200 bg-white/90 backdrop-blur">
    <nav class="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
      <a href="#top" class="flex items-center gap-3">
        <img
          src="https://placehold.co/40x40"
          alt="Miriela Ulloa profile photo"
          class="h-10 w-10 rounded-full object-cover"
        >
        <span class="font-semibold text-gray-900">Miriela Ulloa</span>
      </a>
      <ul class="flex gap-6 text-sm text-gray-600">
        <li v-for="link in links" :key="link.href">
          <a :href="link.href" class="hover:text-blue-600">{{ link.label }}</a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<script setup lang="ts">
const links = [
  { href: '#gis', label: 'GIS' },
  { href: '#modeling', label: 'Modeling' },
  { href: '#experience', label: 'Experience' },
  { href: '#publications', label: 'Publications' },
  { href: '#contact', label: 'Contact' },
]
</script>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/nuxt/app-nav.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app/components/AppNav.vue test/nuxt/app-nav.test.ts
git commit -m "feat: add AppNav component"
```

---

### Task 5: HeroSection component (TDD)

**Files:**
- Create: `app/components/HeroSection.vue`
- Test: `test/nuxt/hero-section.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import HeroSection from '~/components/HeroSection.vue'

describe('HeroSection', () => {
  it('renders the name and title', async () => {
    const component = await mountSuspended(HeroSection)

    expect(component.text()).toContain('Miriela Ulloa')
    expect(component.text()).toContain('Geologist')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/nuxt/hero-section.test.ts`
Expected: FAIL — cannot resolve `~/components/HeroSection.vue`

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <section id="top" class="flex min-h-screen flex-col items-center justify-center gap-4 px-4 pt-16 text-center">
    <img
      src="https://placehold.co/160x160"
      alt="Miriela Ulloa"
      class="h-40 w-40 rounded-full object-cover shadow-md"
    >
    <h1 class="text-3xl font-bold text-gray-900 sm:text-4xl">
      Miriela Ulloa
    </h1>
    <p class="text-lg text-gray-600">
      Geologist &middot; MSc &middot; GIS Specialist
    </p>
    <p class="max-w-xl text-gray-500">
      Placeholder introduction. Replace with a short bio describing mineral mapping,
      deposit modeling, and geospatial analysis work.
    </p>
  </section>
</template>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/nuxt/hero-section.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app/components/HeroSection.vue test/nuxt/hero-section.test.ts
git commit -m "feat: add HeroSection component"
```

---

### Task 6: GisGallery component (TDD)

**Files:**
- Create: `app/components/GisGallery.vue`
- Test: `test/nuxt/gis-gallery.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import GisGallery from '~/components/GisGallery.vue'

describe('GisGallery', () => {
  it('renders 6 indicator buttons and switches the active image on click', async () => {
    const component = await mountSuspended(GisGallery)
    const indicators = component.findAll('button[aria-label^="Show image"]')

    expect(indicators).toHaveLength(6)
    expect(indicators[0]!.attributes('aria-current')).toBe('true')

    await indicators[2]!.trigger('click')

    expect(indicators[2]!.attributes('aria-current')).toBe('true')
    expect(indicators[0]!.attributes('aria-current')).toBe('false')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/nuxt/gis-gallery.test.ts`
Expected: FAIL — cannot resolve `~/components/GisGallery.vue`

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <section id="gis" class="mx-auto max-w-5xl px-4 py-20">
    <h2 class="mb-8 text-2xl font-bold text-gray-900">GIS Works</h2>
    <div class="relative overflow-hidden rounded-lg border border-gray-200">
      <img
        :src="images[activeIndex].src"
        :alt="images[activeIndex].alt"
        class="h-80 w-full object-cover"
      >
      <p class="bg-gray-50 px-4 py-2 text-sm text-gray-600">
        {{ images[activeIndex].caption }}
      </p>
    </div>
    <div class="mt-4 flex justify-center gap-2">
      <button
        v-for="(image, index) in images"
        :key="image.src"
        type="button"
        class="h-2.5 w-2.5 rounded-full"
        :class="index === activeIndex ? 'bg-blue-600' : 'bg-gray-300'"
        :aria-label="`Show image ${index + 1}`"
        :aria-current="index === activeIndex"
        @click="activeIndex = index"
      />
    </div>
  </section>
</template>

<script setup lang="ts">
interface GisImage {
  src: string
  alt: string
  caption: string
}

const images: GisImage[] = Array.from({ length: 6 }, (_, i) => ({
  src: `https://placehold.co/800x400?text=GIS+Map+${i + 1}`,
  alt: `Placeholder GIS map ${i + 1}`,
  caption: `Placeholder caption for map ${i + 1}`,
}))

const activeIndex = ref(0)
</script>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/nuxt/gis-gallery.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app/components/GisGallery.vue test/nuxt/gis-gallery.test.ts
git commit -m "feat: add GisGallery component"
```

---

### Task 7: ModelingSection component (TDD)

**Files:**
- Create: `app/components/ModelingSection.vue`
- Test: `test/nuxt/modeling-section.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ModelingSection from '~/components/ModelingSection.vue'

describe('ModelingSection', () => {
  it('renders the section heading', async () => {
    const component = await mountSuspended(ModelingSection)

    expect(component.text()).toContain('Deposit Modeling')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/nuxt/modeling-section.test.ts`
Expected: FAIL — cannot resolve `~/components/ModelingSection.vue`

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <section id="modeling" class="bg-gray-50 px-4 py-20">
    <div class="mx-auto max-w-5xl">
      <h2 class="mb-4 text-2xl font-bold text-gray-900">Deposit Modeling</h2>
      <p class="mb-6 max-w-2xl text-gray-600">
        Placeholder description of ore deposit modeling work using Micromine software.
      </p>
      <img
        src="https://placehold.co/800x450?text=Micromine+Model"
        alt="Placeholder deposit model screenshot"
        class="w-full max-w-2xl rounded-lg border border-gray-200"
      >
    </div>
  </section>
</template>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/nuxt/modeling-section.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app/components/ModelingSection.vue test/nuxt/modeling-section.test.ts
git commit -m "feat: add ModelingSection component"
```

---

### Task 8: ExperienceSection component (TDD)

**Files:**
- Create: `app/components/ExperienceSection.vue`
- Test: `test/nuxt/experience-section.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ExperienceSection from '~/components/ExperienceSection.vue'

describe('ExperienceSection', () => {
  it('renders the skills list', async () => {
    const component = await mountSuspended(ExperienceSection)

    expect(component.text()).toContain('QGIS')
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/nuxt/experience-section.test.ts`
Expected: FAIL — cannot resolve `~/components/ExperienceSection.vue`

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <section id="experience" class="mx-auto max-w-5xl px-4 py-20">
    <h2 class="mb-4 text-2xl font-bold text-gray-900">Experience</h2>
    <p class="mb-6 max-w-2xl text-gray-600">
      Placeholder professional summary: geologist and GIS specialist with experience in
      mineral mapping and geospatial data analysis.
    </p>
    <ul class="flex flex-wrap gap-2">
      <li
        v-for="skill in skills"
        :key="skill"
        class="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700"
      >
        {{ skill }}
      </li>
    </ul>
  </section>
</template>

<script setup lang="ts">
const skills = ['QGIS', 'Micromine', 'Excel', 'Geological Mapping', 'Remote Sensing']
</script>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/nuxt/experience-section.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app/components/ExperienceSection.vue test/nuxt/experience-section.test.ts
git commit -m "feat: add ExperienceSection component"
```

---

### Task 9: PublicationsSection component (TDD)

**Files:**
- Create: `app/components/PublicationsSection.vue`
- Test: `test/nuxt/publications-section.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import PublicationsSection from '~/components/PublicationsSection.vue'

describe('PublicationsSection', () => {
  it('renders a link for each publication', async () => {
    const component = await mountSuspended(PublicationsSection)
    const links = component.findAll('a')

    expect(links.length).toBeGreaterThanOrEqual(3)
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/nuxt/publications-section.test.ts`
Expected: FAIL — cannot resolve `~/components/PublicationsSection.vue`

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <section id="publications" class="bg-gray-50 px-4 py-20">
    <div class="mx-auto max-w-5xl">
      <h2 class="mb-6 text-2xl font-bold text-gray-900">Publications</h2>
      <ul class="space-y-3">
        <li v-for="pub in publications" :key="pub.title">
          <a :href="pub.url" class="font-medium text-blue-600 hover:underline">
            {{ pub.title }}
          </a>
          <span class="text-sm text-gray-500"> &mdash; {{ pub.venue }}, {{ pub.year }}</span>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
interface Publication {
  title: string
  venue: string
  year: number
  url: string
}

const publications: Publication[] = [
  { title: 'Placeholder Publication Title 1', venue: 'Placeholder Journal', year: 2024, url: '#' },
  { title: 'Placeholder Publication Title 2', venue: 'Placeholder Conference', year: 2023, url: '#' },
  { title: 'Placeholder Publication Title 3', venue: 'Placeholder Report Series', year: 2022, url: '#' },
]
</script>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/nuxt/publications-section.test.ts`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add app/components/PublicationsSection.vue test/nuxt/publications-section.test.ts
git commit -m "feat: add PublicationsSection component"
```

---

### Task 10: ContactForm component (TDD)

**Files:**
- Create: `app/components/ContactForm.vue`
- Test: `test/nuxt/contact-form.test.ts`

- [ ] **Step 1: Write the failing test**

```ts
import { describe, expect, it, vi } from 'vitest'
import { flushPromises } from '@vue/test-utils'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import ContactForm from '~/components/ContactForm.vue'

describe('ContactForm', () => {
  it('renders labeled fields for name, email, and message', async () => {
    const component = await mountSuspended(ContactForm)

    expect(component.find('label[for="contact-name"]').exists()).toBe(true)
    expect(component.find('#contact-name').exists()).toBe(true)
    expect(component.find('label[for="contact-email"]').exists()).toBe(true)
    expect(component.find('#contact-email').exists()).toBe(true)
    expect(component.find('label[for="contact-message"]').exists()).toBe(true)
    expect(component.find('#contact-message').exists()).toBe(true)
  })

  it('shows a success message after a successful submit', async () => {
    vi.stubGlobal('$fetch', vi.fn().mockResolvedValue({ ok: true }))

    const component = await mountSuspended(ContactForm)
    await component.find('#contact-name').setValue('Jane Doe')
    await component.find('#contact-email').setValue('jane@example.com')
    await component.find('#contact-message').setValue('Hello there')
    await component.find('form').trigger('submit.prevent')
    await flushPromises()

    expect(component.find('[role="status"]').text()).toContain('Message sent')

    vi.unstubAllGlobals()
  })

  it('shows an error message when the submit fails', async () => {
    vi.stubGlobal('$fetch', vi.fn().mockRejectedValue(new Error('network error')))

    const component = await mountSuspended(ContactForm)
    await component.find('#contact-name').setValue('Jane Doe')
    await component.find('#contact-email').setValue('jane@example.com')
    await component.find('#contact-message').setValue('Hello there')
    await component.find('form').trigger('submit.prevent')
    await flushPromises()

    expect(component.find('[role="alert"]').text()).toContain('Something went wrong')

    vi.unstubAllGlobals()
  })
})
```

- [ ] **Step 2: Run test to verify it fails**

Run: `npx vitest run test/nuxt/contact-form.test.ts`
Expected: FAIL — cannot resolve `~/components/ContactForm.vue`

- [ ] **Step 3: Write minimal implementation**

```vue
<template>
  <section id="contact" class="mx-auto max-w-2xl px-4 py-20">
    <h2 class="mb-6 text-2xl font-bold text-gray-900">Contact</h2>
    <form class="flex flex-col gap-4" @submit.prevent="submit">
      <div class="flex flex-col gap-1">
        <label for="contact-name" class="text-sm font-medium text-gray-700">Name</label>
        <input
          id="contact-name"
          v-model="form.name"
          type="text"
          required
          class="rounded-md border border-gray-300 px-3 py-2"
        >
      </div>
      <div class="flex flex-col gap-1">
        <label for="contact-email" class="text-sm font-medium text-gray-700">Email</label>
        <input
          id="contact-email"
          v-model="form.email"
          type="email"
          required
          class="rounded-md border border-gray-300 px-3 py-2"
        >
      </div>
      <div class="flex flex-col gap-1">
        <label for="contact-message" class="text-sm font-medium text-gray-700">Message</label>
        <textarea
          id="contact-message"
          v-model="form.message"
          required
          rows="5"
          class="rounded-md border border-gray-300 px-3 py-2"
        />
      </div>
      <button
        type="submit"
        :disabled="status === 'sending'"
        class="rounded-md bg-blue-600 px-4 py-2 font-medium text-white disabled:opacity-50"
      >
        {{ status === 'sending' ? 'Sending…' : 'Send message' }}
      </button>
      <p v-if="status === 'success'" role="status" class="text-sm text-green-600">
        Message sent. Thank you!
      </p>
      <p v-if="status === 'error'" role="alert" class="text-sm text-red-600">
        {{ errorMessage }}
      </p>
    </form>
  </section>
</template>

<script setup lang="ts">
type Status = 'idle' | 'sending' | 'success' | 'error'

const form = reactive({ name: '', email: '', message: '' })
const status = ref<Status>('idle')
const errorMessage = ref('')

const submit = async () => {
  status.value = 'sending'
  errorMessage.value = ''
  try {
    await $fetch('/api/contact', {
      method: 'POST',
      body: { ...form },
    })
    status.value = 'success'
    form.name = ''
    form.email = ''
    form.message = ''
  } catch {
    status.value = 'error'
    errorMessage.value = 'Something went wrong. Please try again later.'
  }
}
</script>
```

- [ ] **Step 4: Run test to verify it passes**

Run: `npx vitest run test/nuxt/contact-form.test.ts`
Expected: PASS (3 tests)

- [ ] **Step 5: Commit**

```bash
git add app/components/ContactForm.vue test/nuxt/contact-form.test.ts
git commit -m "feat: add ContactForm component"
```

---

### Task 11: Wire up the single-page index route

**Files:**
- Create: `app/pages/index.vue`

- [ ] **Step 1: Write the page**

```vue
<template>
  <div>
    <AppNav />
    <HeroSection />
    <GisGallery />
    <ModelingSection />
    <ExperienceSection />
    <PublicationsSection />
    <ContactForm />
  </div>
</template>
```

Components in `app/components/` are auto-imported by Nuxt, so no explicit `import`
statements are needed.

- [ ] **Step 2: Verify it renders**

Run: `npm run dev`, then in another terminal:

```bash
curl -s http://localhost:3000/ | grep -o 'Miriela Ulloa' | head -1
```

Expected output: `Miriela Ulloa`

Stop the dev server (Ctrl+C) when done.

- [ ] **Step 3: Commit**

```bash
git add app/pages/index.vue
git commit -m "feat: wire up single-page portfolio route"
```

---

### Task 12: Playwright end-to-end test

**Files:**
- Create: `tests/portfolio.spec.ts`

- [ ] **Step 1: Write the test**

```ts
import { expect, test } from '@nuxt/test-utils/playwright'

test('nav links scroll to each section', async ({ page, goto }) => {
  await goto('/', { waitUntil: 'hydration' })

  const sections: Array<[string, string]> = [
    ['GIS', 'gis'],
    ['Modeling', 'modeling'],
    ['Experience', 'experience'],
    ['Publications', 'publications'],
    ['Contact', 'contact'],
  ]

  for (const [label, id] of sections) {
    await page.getByRole('link', { name: label }).click()
    await expect(page.locator(`#${id}`)).toBeInViewport()
  }
})

test('submits the contact form successfully', async ({ page, goto }) => {
  await page.route('**/api/contact', async (route) => {
    await route.fulfill({ status: 200, json: { ok: true } })
  })

  await goto('/', { waitUntil: 'hydration' })
  await page.locator('#contact-name').fill('Jane Doe')
  await page.locator('#contact-email').fill('jane@example.com')
  await page.locator('#contact-message').fill('Hello there')
  await page.getByRole('button', { name: 'Send message' }).click()

  await expect(page.getByRole('status')).toContainText('Message sent')
})
```

- [ ] **Step 2: Run the test**

Run: `npx playwright install --with-deps chromium` (first time only, if not already installed),
then `npm run test:e2e -- tests/portfolio.spec.ts`
Expected: PASS (2 tests)

- [ ] **Step 3: Commit**

```bash
git add tests/portfolio.spec.ts
git commit -m "test: add portfolio e2e tests"
```

---

### Task 13: Full verification pass

**Files:** none (verification only)

- [ ] **Step 1: Run the full unit/component test suite**

Run: `npm test -- run`
Expected: all tests pass, including the pre-existing `test/unit/example.test.ts` and
`test/nuxt/component.test.ts`.

- [ ] **Step 2: Run the full e2e suite**

Run: `npm run test:e2e`
Expected: all tests pass, including the pre-existing `tests/example.spec.ts`.

- [ ] **Step 3: Manual check of the contact route's error path**

With the dev server running (`npm run dev`) and `NUXT_CONTACT_API_ENDPOINT` unset:

```bash
curl -s -o /dev/null -w '%{http_code}\n' -X POST http://localhost:3000/api/contact \
  -H 'Content-Type: application/json' \
  -d '{"name":"Jane","email":"jane@example.com","message":"hi"}'
```

Expected output: `500` (endpoint not configured — confirms validation passed and the
missing-config guard fired).

- [ ] **Step 4: Report results to the user**

Summarize pass/fail for each suite. Do not claim completion if any test failed —
go back to systematic-debugging for the failing task instead.
