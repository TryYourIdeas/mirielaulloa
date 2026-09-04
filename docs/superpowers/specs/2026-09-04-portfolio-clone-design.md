# Portfolio Site Clone — Design

## Context

Rebuild mirielaulloa.com (the user's own site) as a single-page portfolio inside this
Nuxt 4 / Nuxt Content codebase. The live site's structure was inspected via a summary
fetch (nav + sections + rough content categories only — no source text or images were
copied). All copy, images, and publication entries in this build are placeholders for
the user to replace with their real content afterward.

## Visual direction

"Refreshed" style: light/white fixed nav bar, neutral + blue accent palette, modern
portfolio look. Same section structure as the original (Home, GIS, Modeling,
Experience, Publications, Contact).

## Architecture

- `app/pages/index.vue` is a dedicated single-page app. Nuxt's file-based routing
  gives an exact `pages/index.vue` match priority over `app/pages/[...slug].vue` for
  `/`, so the existing Nuxt Content catch-all keeps working for any other page
  (e.g. `/about`) without change.
- The page is a fixed nav + stacked `<section id="...">` blocks, with the nav
  links smooth-scrolling to `#gis`, `#modeling`, `#experience`, `#publications`,
  `#contact`.
- Styling via Tailwind (`@nuxtjs/tailwindcss`, already installed).

## Components (`app/components/`)

- `AppNav.vue` — fixed top nav: profile photo (placeholder), name, section links.
  Highlights the active section on scroll (optional nice-to-have, not required for v1).
- `HeroSection.vue` — name, title line ("Geologist · MSc · GIS Specialist"),
  short placeholder intro paragraph.
- `GisGallery.vue` — image carousel with numbered indicators; accepts an array of
  `{ src, alt, caption }` placeholder entries.
- `ModelingSection.vue` — deposit-modeling blurb (Micromine) + placeholder screenshot.
- `ExperienceSection.vue` — placeholder skills/background text (QGIS, Excel, geological
  mapping, etc. — kept as generic placeholder, not copied from the live site).
- `PublicationsSection.vue` — placeholder list of publication entries
  (`{ title, venue, year, url }`), rendered as a list of links.
- `ContactForm.vue` — controlled form (name, email, message) with an
  `idle | sending | success | error` state machine driving the submit button and
  inline feedback message.

## Contact form backend

- `server/api/contact.post.ts`: Nitro server route. Validates the incoming JSON body
  (name, email, message — all required, email format checked), then `fetch`s it to
  the user-supplied endpoint URL from the `CONTACT_API_ENDPOINT` runtime env var,
  attaching an `Authorization` (or custom) header from `CONTACT_API_KEY` if set.
  Returns `{ ok: true }` on success or a 4xx/5xx with an error message on failure —
  never leaks the upstream endpoint URL or key to the client.
- `.env.example` documents `CONTACT_API_ENDPOINT` and `CONTACT_API_KEY` (both read via
  `useRuntimeConfig()` / `runtimeConfig` in `nuxt.config.ts`, not `process.env`
  directly, so they work in both dev and built/deployed output).
- `ContactForm.vue` calls `$fetch('/api/contact', { method: 'POST', body })`.

## Testing

- `test/nuxt/contact-form.test.ts`: mount `ContactForm.vue`, mock global `$fetch`,
  assert it renders required fields, shows success state on a resolved mock and
  error state on a rejected mock, and that fields have accessible labels
  (via `@testing-library/vue` if added, otherwise DOM queries against `component.find`).
- `test/unit/contact-validation.test.ts`: unit-test the request body validation logic
  used by `server/api/contact.post.ts` (extracted into a small pure function so it's
  testable without booting Nitro).
- `tests/portfolio.spec.ts` (Playwright): loads `/`, asserts the nav links scroll to
  each section's `id`, and exercises the contact form end-to-end against a mocked
  `/api/contact` route (`page.route`) to assert the success UI without hitting a real
  external endpoint.

## Out of scope for v1

- Real content/images/publications (placeholders only — user fills in later).
- CMS-driven editing of gallery/publications data (hardcoded placeholder arrays for now;
  could move to `content/` collections later if desired).
- Active-section nav highlighting on scroll (nice-to-have, not required).
