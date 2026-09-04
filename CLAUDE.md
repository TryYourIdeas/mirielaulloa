# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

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

This is a **Nuxt 4** content-driven site built on **Nuxt Content v3**.

- `content.config.ts` defines a single `content` page collection sourced from everything under `content/` (`content/index.md`, `content/about.md`, etc.). Content is compiled into a local SQLite DB at `.data/content/contents.sqlite` (gitignored, rebuilt on dev/build).
- `app/pages/[...slug].vue` is a catch-all route: it queries the `content` collection by `route.path` via `queryCollection('content').path(route.path).first()` and renders the result with `<ContentRenderer>`, 404ing if no matching page exists. Adding a new page = adding a new Markdown file under `content/`, not a new route file.
- `app/app.vue` is the root shell (`NuxtRouteAnnouncer` + `NuxtPage`) — no layouts yet.
- `app/components/` holds ad-hoc Vue SFCs (currently example-only: `Counter.vue`, `Alert.vue`).

### Modules enabled (`nuxt.config.ts`)

`@nuxt/content`, `@nuxt/a11y`, `@nuxt/icon`, `@nuxt/image`, `@nuxt/scripts`, `@nuxt/test-utils`, `@comark/nuxt`, `@nuxtjs/leaflet`, `@nuxtjs/seo`, `@nuxtjs/tailwindcss`, `@pinia/nuxt`, `@vueuse/nuxt`.

### Testing setup

- Two separate Vitest projects are configured in `vitest.config.ts`: a plain `node` environment project for pure unit tests (`test/unit/`), and a Nuxt-aware project (`test/nuxt/`) using `@nuxt/test-utils`' `defineVitestProject` with `happy-dom`, for mounting components via `mountSuspended`.
- Playwright e2e tests live in `tests/` (separate from `test/`) and use `@nuxt/test-utils/playwright`'s `test`/`expect`, which auto-boots the Nuxt app (`goto(path, { waitUntil: 'hydration' })`).

## User's global git/style preferences (from CLAUDE.md)

- Commit prefixes: `feat:`, `bugfix:`, `secfix:`, `refactor:`, `config:`, `docs:`
- Frontend: TypeScript/Vue (this repo is Nuxt/Vue/TS)
- New components should get Vitest unit tests and, where relevant, accessibility-focused tests via testing-library
- UI/design tasks should use the Stitch MCP tool; UI testing should use Playwright MCP
- Environment parameters belong in `.env` files (see `.gitignore` — `.env*` is ignored, `.env.example` is not)
