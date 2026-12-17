# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Articles and admin

`/admin` edits articles stored in Postgres; `/articles` shows them. See `docs/admin-articles.md`.
- Server code: `server/api/{articles,admin}`, `server/db`, `server/lib/tasks` (AI translation tasks).
- Always import `useI18n` from `~/composables/useI18n`: the auto-imported one is a nuxt-seo stub.
- Only paths listed in `server/utils/needsDatabase.ts` may touch Postgres; the rest works without it.
- Never read secrets with `process.env` in `nuxt.config.ts`; run `npm run check:secrets` after config changes.
- After changing `server/db/schema.ts` run `npm run db:generate` and commit the new migration.

## Commands

- `npm run test:api` — server tests against local Postgres (`docker compose up -d`)

- `npm run dev` — start dev server at `http://localhost:3000`
- `npm run build` / `npm run preview` — production build / preview
- `npm run generate` — static site generation
- `npm test` / `npm run test:watch` — run all Vitest projects (unit + nuxt)
- `npm run test:unit` — run only the `unit` Vitest project (`test/unit/*.{test,spec}.ts`, node environment)
- `npm run test:nuxt` — run only the `nuxt` Vitest project (`test/nuxt/*.{test,spec}.ts`, happy-dom + Nuxt runtime)
- `npm run test:coverage` — run tests with v8 coverage
- To run a single test file: `npx vitest run test/unit/example.test.ts` (or `--project unit`/`--project nuxt` to scope)
- `npm run test:e2e` — run Playwright tests in `tests/*.spec.ts` against chromium
- `npm run test:e2e:ui` — Playwright UI mode

## Architecture

**Nuxt 4** single-page portfolio (mirielaulloa.com) styled with **Tailwind CSS v4**.

### Home page — redesigned trilingual one-pager

- `app/pages/index.vue` composes the whole landing page: `Topbar`, `Hero`, `AiSection`, `Ways`, `Areas`, `Maps`, `Journey` (incl. publications), `Tools`, `Contact` (+ `ContactForm`) and a floating `WhatsAppFloat`.
- The site copy is **trilingual (ES base · EN · PT)** and lives in `app/lib/content.ts` (`es`/`en`/`pt` objects, typed via `SiteCopy`). All visible text should be added there, not hardcoded in components.
- `app/composables/useI18n.ts` is a light SSR-safe language store: default `es`, persisted to the `mus-lang` cookie + localStorage, auto-detected from `navigator.language` after hydration. `useSiteHead()` (used from `app/app.vue`) keeps `<html lang>`, `<title>`, fonts, favicon and description in sync.
- `app/components/` holds presentational SFCs. Small shared pieces: `Kicker`, `SectionTitle`, `Reveal` (scroll-reveal), `TopoBackground` (procedural SVG contour background), `LanguageSwitch`, plus inline SVG icon components (`ArrowUpRight`, `WhatsAppIcon`, `LinkedInIcon`, …).
- `app/lib/cn.ts` provides the `cn()` class-merge helper (clsx + tailwind-merge).

### Styling — Tailwind CSS v4 (not the Nuxt v3 module)

- Tailwind v4 is wired through the `@tailwindcss/vite` plugin in `nuxt.config.ts` and the global stylesheet `app/assets/css/main.css` (`@import "tailwindcss"`).
- The design tokens live in that file's `@theme` block: earth palette (`sand`/`ink`/`clay`/`gold`/`moss`), display (`Fraunces`) + sans (`Manrope`) fonts loaded from Google Fonts, and keyframe animations (`marquee`, `float`, `pulse-soft`). Extend tokens there — there is **no** `tailwind.config` file.
- Class utilities assume the v4 spacing scale (e.g. `h-4.5`, `h-13`, `top-18`) — do not "fix" them to v3-only classes.
- `app/plugins/client-js.client.ts` adds `.js` to `<html>` so the `.reveal` scroll animation only runs with JS; content stays visible for crawlers/no-JS.

### Rock atlas (`/insidethestone`)

- `public/insidethestone/index.html` is a self-contained page (own CSS, script and ES/EN/PT texts), served as is.
  Link to it with a plain `<a>`, not `NuxtLink`. It shares the site language through the `mus-lang` cookie.

### Nuxt Content pages (secondary)

- Nuxt Content v3 is still enabled: `content.config.ts` defines one `content` page collection from everything under `content/`, compiled to `.data/content/contents.sqlite` (gitignored, rebuilt on dev/build).
- `app/pages/[...slug].vue` is the catch-all that renders those Markdown pages via `<ContentRenderer>` (e.g. `/about`) — `pages/index.vue` wins for `/`. Adding a content page = adding a Markdown file under `content/`.

### Contact form backend

- The dark Contact section includes an email form (`ContactForm.vue`) that POSTs to the Nitro route `server/api/contact.post.ts`.
- The route validates the body (`server/utils/validateContact.ts`) and forwards it to the user-supplied endpoint from the `contactApiEndpoint`/`contactApiKey` runtime config (env: `NUXT_CONTACT_API_ENDPOINT`/`NUXT_CONTACT_API_KEY`, documented in `.env.example`). It never leaks the upstream URL/key to the client.

### Modules enabled (`nuxt.config.ts`)

`@nuxt/content`, `@nuxt/a11y`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/scripts`, `@nuxt/test-utils`, `@comark/nuxt`, `@nuxtjs/leaflet`, `@nuxtjs/seo`, `@pinia/nuxt`, `@vueuse/nuxt` — plus `@tailwindcss/vite` and the global CSS entry.

### Testing setup

- Two separate Vitest projects are configured in `vitest.config.ts`: a plain `node` environment project for pure unit tests (`test/unit/`), and a Nuxt-aware project (`test/nuxt/`) using `@nuxt/test-utils`' `defineVitestProject` with `happy-dom`, for mounting components via `mountSuspended`.
- Playwright e2e tests live in `tests/` (separate from `test/`) and use `@nuxt/test-utils/playwright`'s `test`/`expect`, which auto-boots the Nuxt app (`goto(path, { waitUntil: 'hydration' })`). Note: the language can switch to `en` after hydration based on the browser locale — keep e2e assertions structural or language-tolerant where possible.

## User's global git/style preferences (from CLAUDE.md)

- Commit prefixes: `feat:`, `bugfix:`, `secfix:`, `refactor:`, `config:`, `docs:`
- Frontend: TypeScript/Vue (this repo is Nuxt/Vue/TS)
- New components should get Vitest unit tests and, where relevant, accessibility-focused tests via testing-library
- UI/design tasks should use the Stitch MCP tool; UI testing should use Playwright MCP
- Environment parameters belong in `.env` files (see `.gitignore` — `.env*` is ignored, `.env.example` is not)
