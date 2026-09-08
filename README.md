# mirielaulloa.com — Nuxt portfolio

Trilingual (ES · EN · PT) single-page portfolio for Miriela Ulloa Santana — geologist,
MSc and GIS specialist — built with **Nuxt 4** and styled with **Tailwind CSS v4**.

## Highlights

- Redesigned landing page (`app/pages/index.vue`) composed of small components in
  `app/components/` (Topbar, Hero, AI section, Ways, Areas, Maps, Journey +
  publications, Tools, Contact).
- Site copy is centralized in `app/lib/content.ts` for Spanish (base), English and
  Portuguese, switched via `app/composables/useI18n.ts` (cookie + localStorage,
  SSR-safe).
- Contact section offers WhatsApp / LinkedIn / SpatialNode links plus an email form
  that forwards through `server/api/contact.post.ts` to a configured endpoint
  (`NUXT_CONTACT_API_ENDPOINT` / `NUXT_CONTACT_API_KEY` — see `.env.example`).
- Nuxt Content v3 pages are still supported under `content/` (e.g. `/about`), served
  by the `app/pages/[...slug].vue` catch-all.

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:3000
npm run build      # production build
npm run preview    # preview the production build
npm run test:unit  # Vitest unit project (test/unit)
npm run test:nuxt  # Vitest Nuxt project (test/nuxt)
npm run test:e2e   # Playwright end-to-end tests (tests/)
```

## Styling

Tailwind v4 is wired via the `@tailwindcss/vite` plugin; design tokens (earth palette,
fonts, animations) are defined in the `@theme` block of `app/assets/css/main.css`.
There is no `tailwind.config` file — extend tokens in `main.css`.
