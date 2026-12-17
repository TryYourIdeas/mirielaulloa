# Articles Admin Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** An `/admin` section to write, translate and publish articles, and public `/articles` pages.

**Architecture:** Nitro routes over Drizzle/Postgres, images in S3, login through `nuxt-iam-client`, AI
translation as a database-backed background task. Code is copied and trimmed from the reference
project, `REF=/mnt/data/sources/tryyourideas/web/home`.

**Tech Stack:** Nuxt 4, drizzle-orm ^0.45, postgres ^3.4, pg ^8, @aws-sdk/client-s3, @anthropic-ai/sdk,
@vueup/vue-quill, turndown, markdown-it, @comark/nuxt, Vitest, testing-library, Playwright.

**Spec:** `docs/superpowers/specs/2026-12-16-admin-articles-design.md`

## Global Constraints
- Base locale `es`; translation locales `en`, `pt`. Admin UI copy in Spanish. Public copy goes in `app/lib/content.ts`.
- Category keys: `geology`, `exploration`, `gis`, `ai`, `news` (default `news`).
- Status: `draft` | `published`. Images: JPEG/PNG/WebP/GIF, max 5 MB.
- Secrets are read at runtime only. Never `process.env.X` for a secret inside `nuxt.config.ts`; never commit `.output/` by hand.
- The home page and `npm run build` work with no database.
- Translation model default `claude-sonnet-5-5`, override `NEWS_TRANSLATION_MODEL`.
- Changes to `REF` or `../tryyourideas/web/lib` are out of scope.
- Work on `feat/admin-articles`; commit per task; do not push.
- "Copy REF/x" means copy, rename news→article, drop ratings, tenants and `debugLog` calls that log emails.

## Review Focus
1. Database unreachable → `/` still returns 200; `/articles` shows a message (Task 1, 7).
2. Accented titles → `Geología del litio` becomes `geologia-del-litio` (the reference's slugify breaks this) (Task 3).
3. Session expires while writing → save shows a message and keeps the text (Task 6).
4. Re-saving an article must not erode headings, lists or links through HTML↔Markdown (Task 3).
5. Spanish text edited after a translation was saved → that language tab warns it may be out of date (Task 8).

---

### Task 1: Database foundation
**Files:** Create `compose.yml`, `drizzle.config.ts`, `server/db/{client,schema}.ts`, `server/db/migrations/`,
`server/utils/migrate.ts`, `server/plugins/migrate.ts`, `server/utils/needsDatabase.ts`, `test/unit/needs-database.test.ts`.
Modify `package.json`, `nuxt.config.ts`, `.env.example`.

**Interfaces:** Produces `db` (drizzle) and tables `articles`, `articleTranslations`, `backgroundTasks` (columns as in
the spec; `backgroundTasks` as `REF/server/db/schema/public.ts`); `needsDatabase(path: string): boolean`.

- [ ] Install the Tech Stack packages plus `drizzle-kit`, `@testing-library/vue`, `@testing-library/jest-dom`.
- [ ] `compose.yml`: `postgres:18-alpine`, host port **5435**, database `mirielaulloa`.
- [ ] `.env.example`: every variable in the spec's Environment section, empty, with a one-line comment; `DATABASE_URL` comment shows `postgres://postgres:postgres@localhost:5435/mirielaulloa`.
- [ ] Failing test:
```ts
it.each(['/', '/about', '/_nuxt/x.js', '/api/contact', '/administrator'])('%s needs no database', p => expect(needsDatabase(p)).toBe(false))
it.each(['/admin', '/admin/articles?x=1', '/api/admin/session', '/api/articles', '/api/articles/a'])('%s does', p => expect(needsDatabase(p)).toBe(true))
```
- [ ] Implement it; copy `REF/server/{utils,plugins}/migrate.ts` (public part only, asset `migrations`, schema `drizzle_public`), returning early when `!needsDatabase(event.path)`.
- [ ] `npx drizzle-kit generate`; `docker compose up -d`; `npm run test:unit -- --run` passes.
- [ ] Commit `feat: add articles database schema and migrations`.

### Task 2: Admin login
**Files:** Create `server/utils/adminAuth.ts`, `server/plugins/iam-migrate.ts`, `server/api/admin/session.get.ts`,
`server/api/admin/auth/iam/test-login.post.ts`, `app/composables/useAdminAuth.ts`, `app/middleware/admin-auth.ts`,
`app/pages/admin/{login,authenticated,not-authenticated,index}.vue`, `test/unit/admin-emails.test.ts`,
`test/api/admin-auth.test.ts`, `test/api/helpers.ts`. Modify `nuxt.config.ts`, `vitest.config.ts`, `package.json`.

**Interfaces:** Produces `parseAdminEmails(raw: string | undefined): string[]`,
`requireAdminSession(event): Promise<{ email: string }>` (401 otherwise),
`loginAsAdmin(email?: string): Promise<{ cookie: string }>`, page meta `{ middleware: 'admin-auth' }`.

- [ ] Add `"nuxt-iam-client": "file:../tryyourideas/web/lib/nuxt-iam-client"`; one instance `admin`, `iam: { url: '', appId: '', appSecret: '' }`, paths as `REF/nuxt.config.ts`, `afterLoginPath: '/admin/authenticated'`.
- [ ] In a `nitro:config` hook, remove the module's `server/plugins/migrate` from `config.plugins`; `iam-migrate.ts` calls that plugin with a stub `nitroApp`, captures its `request` handler and runs it only when `needsDatabase(event.path)`.
- [ ] `vitest.config.ts`: third project `api` (`test/api/*.test.ts`, node, `fileParallelism: false`, `setup()` as `REF/test/e2e-api`); script `test:api`; `test` runs unit and nuxt only.
- [ ] Failing tests: `parseAdminEmails(' A@x.com, b@y.com ,')` → `['a@x.com','b@y.com']`; `undefined` → `[]`. API: listed email → `{ authenticated: true }`; unlisted → `false`; test-login without `ALLOW_ADMIN_TEST_LOGIN=true` → 404.
- [ ] Implement from `REF/server/utils/adminAuth.ts` (no API keys), and the composable, middleware and pages.
- [ ] `npm run test:unit -- --run && npm run test:api` pass. Start the built server with the database stopped: `curl -s -o /dev/null -w '%{http_code}' localhost:3000/` → `200`.
- [ ] Commit `feat: add admin login through tryyourideas ID`.

### Task 3: Article rules
**Files:** Create `shared/utils/article.ts`, `server/utils/markdown.ts`, `test/unit/article-rules.test.ts`.

**Interfaces:** Produces `CATEGORIES`, `type Category`, `type Lang = 'es'|'en'|'pt'`, `slugify(title: string): string`,
`parseArticleInput(body: unknown): { ok: true, value: ArticleInput } | { ok: false, message: string }` where
`ArticleInput = { title, slug, description: string|null, image: string|null, author: string|null, category: Category, status: 'draft'|'published', bodyHtml }`;
`htmlToMarkdown(html: string): string`, `markdownToHtml(md: string): string` (raw HTML disabled).

- [ ] Failing tests:
```ts
expect(slugify('  Geología del Litio: ¿qué sigue? ')).toBe('geologia-del-litio-que-sigue')
expect(parseArticleInput({ title: 'a', slug: 'a', bodyHtml: '<p><br></p>' }).ok).toBe(false)
expect(parseArticleInput({ title: 'a', slug: 'Mal Slug', bodyHtml: '<p>x</p>' }).ok).toBe(false)
expect(parseArticleInput({ title: 'a', slug: 'a', bodyHtml: '<p>x</p>', category: 'zzz' }).ok).toBe(false)
const md = '## Título\n\n- uno\n- dos\n\n[enlace](https://x.com) **negrita**'
const once = htmlToMarkdown(markdownToHtml(md))
expect(htmlToMarkdown(markdownToHtml(once))).toBe(once)
for (const part of ['## Título', 'uno', '[enlace](https://x.com)', '**negrita**']) expect(once).toContain(part)
```
- [ ] Implement (turndown with `headingStyle: 'atx'`, `bulletListMarker: '-'`); tests pass; commit `feat: add article rules`.

### Task 4: Admin article API and image upload
**Files:** Create `docs/api/articles.openapi.yaml` (first; covers every route in Tasks 4, 7, 8, 9),
`server/api/admin/articles/{index.get,index.post,upload-image.post}.ts`, `.../[id].{get,patch,delete}.ts`,
`server/utils/s3ImageUpload.ts`, `test/api/admin-articles.test.ts`.

**Interfaces:** Consumes Tasks 1–3. Produces `GET /api/admin/articles` → `{ articles }`; `POST` → `{ article: { id } }`;
`GET /:id` → `ArticleInput & { id, updatedAt }`; `PATCH`, `DELETE`; `POST upload-image` (field `file`) → `{ url }`.

- [ ] Failing API tests: every route 401 without session; create→get→patch→delete; duplicate slug 409; invalid body 400; unknown or non-UUID id 404; `published_at` set on first publish and kept on later saves; upload of `text/plain` 422, over 5 MB 413, unconfigured bucket 500 `La subida de imágenes no está configurada`.
- [ ] Implement from `REF/server/api/admin/news/*` and `REF/server/utils/s3ImageUpload.ts`; tests pass; commit `feat: add admin article API and S3 image upload`.

### Task 5: Screen mock-ups
**Files:** Create `docs/design/articles.md` (Stitch project and screen ids, notes).

- [ ] In Stitch, using the tokens in `app/assets/css/main.css`: public list, public article, admin list, admin editor. Save the project id to project memory.
- [ ] Commit `docs: add article screen designs`.

### Task 6: Admin screens
**Files:** Create `app/pages/admin/articles/index.vue`, `.../[id]/index.vue` (`new` creates), `.../[id]/preview.vue`,
`app/components/admin/{ArticleForm,SaveButton,AdminBreadcrumb}.vue`, `app/composables/useSaveState.ts`,
`test/nuxt/article-form.test.ts`, `test/nuxt/admin-articles.test.ts`. Modify `nuxt.config.ts` (robots and sitemap exclude `/admin`).

**Interfaces:** Consumes Task 4. `ArticleForm` props `{ modelValue: ArticleInput, saveState, error: string }`, emits `update:modelValue`, `save`.

- [ ] Failing testing-library tests: each field is reachable by its Spanish label (`Título`, `Slug`, `Descripción`, `Categoría`, `Estado`, `Autor`, `Imagen`); typing a title fills the slug only on a new article; delete asks for confirmation; a save rejected with 401 shows `Tu sesión expiró. Inicia sesión en otra pestaña y guarda de nuevo.` and the title input keeps its value.
- [ ] Implement from `REF/app/pages/admin/news/*`, matching Task 5; `QuillEditor` inside `<ClientOnly>`.
- [ ] `npm run test:nuxt -- --run` passes; commit `feat: add admin article screens`.

### Task 7: Public articles
**Files:** Create `server/api/articles/{index.get,[slug].get}.ts`, `app/pages/articles/{index,[slug]}.vue`,
`app/components/ArticleCard.vue`, `test/api/public-articles.test.ts`, `test/nuxt/articles-pages.test.ts`.
Modify `app/lib/content.ts` (`nav.articles`, `articles` block with category labels, empty and error text), `app/components/Topbar.vue`, `test/nuxt/topbar.test.ts`.

**Interfaces:** Produces `GET /api/articles?lang=&category=` → `{ articles: { slug, title, description, image, category, publishedAt }[] }`;
`GET /api/articles/:slug?lang=` → same plus `body` (Markdown), `author`.

- [ ] Failing tests: draft absent from list and 404 by slug; `lang=en` without a published translation returns Spanish; with one, English; unknown `lang` or `category` is ignored; list newest first. Topbar: on `/` section links stay `#areas`, elsewhere `/#areas`; an `Artículos` link to `/articles` exists. List page shows the error copy when the API fails, and its category buttons filter the list (`?category=` in the URL).
- [ ] Implement from `REF/server/api/news/*`; render `body` with `<Markdown :value>`; per-article title, description and OG image via `useSeoMeta`.
- [ ] Tests pass; commit `feat: add public article pages`.

### Task 8: Translations
**Files:** Create `server/api/admin/articles/[id]/translations/{index.get,[locale].put,[locale].delete}.ts`,
`app/components/admin/TranslationEditor.vue`, `test/api/translations.test.ts`, `test/nuxt/translation-editor.test.ts`.
Modify the editor page (tabs Español, English, Português; only after first save).

**Interfaces:** `Translation = { locale: 'en'|'pt', title, description: string|null, bodyHtml, status, updatedAt }`;
`TranslationEditor` props `{ articleId, locale, translation: Translation|null, sourceUpdatedAt: string }`, emits `saved`, `deleted`.

- [ ] Failing tests: upsert twice keeps one row; `es` or `fr` → 400; 401 without session; deleting the article removes translations; `translation.updatedAt < sourceUpdatedAt` shows `El texto en español cambió después de esta traducción.`
- [ ] Implement from `REF` translation routes and `AdminNewsTranslationEditor.vue`; tests pass; commit `feat: add English and Portuguese translations`.

### Task 9: AI translation drafts
**Files:** Create `server/lib/tasks/*` and `server/lib/articles/translate.ts` (copy `REF/server/lib/{tasks,news}` with their tests under `test/unit`),
`server/utils/anthropic.ts`, `server/plugins/tasks.ts`, `server/api/admin/tasks/{index.get,events.get,[id].delete}.ts`,
`.../tasks/[id]/retry.post.ts`, `.../translations/[locale]/suggest.post.ts`, `app/composables/useBackgroundTasks.ts`,
`test/api/translation-tasks.test.ts`. Modify `TranslationEditor.vue`, the article delete route.

**Interfaces:** `translateArticle(article: { title, description, body }, locale: 'en'|'pt')` — Spanish → `English` | `Brazilian Portuguese`;
task type `article.translate`, refType `article`, refKey = locale; suggest → `{ taskId }`, 409 if one is active or awaiting review (`?replace=true` replaces).

- [ ] Failing tests: the ported runner and translator tests (system prompt says `from Spanish`; default model `claude-sonnet-5-5`); with `TASKS_RUNNER_ENABLED=false`, suggest → 202/200 `taskId`, second → 409, saving while active → 409; runner starts only on `needsDatabase` paths; missing `ANTHROPIC_API_KEY` fails the task with `La traducción con IA no está configurada`.
- [ ] Component tests: editor read-only while running; draft does not overwrite unsaved edits; failed task shows `Reintentar`.
- [ ] Implement; `npm test && npm run test:api` pass; commit `feat: add AI translation drafts`.

### Task 10: End to end, safety check, docs
**Files:** Create `tests/admin-articles.spec.ts`, `scripts/check-output-secrets.sh`, `docs/admin-articles.md`. Modify `tests/portfolio.spec.ts` if needed, `package.json`, `CLAUDE.md`.

- [ ] Playwright: test-login → create → draft invisible → publish → visible on `/articles` → save an English translation → delete.
- [ ] `check-output-secrets.sh`: build with a sentinel `SENTINEL_<NAME>` for every secret in `.env.example` and no reachable database; fail if `grep -r SENTINEL_ .output` matches or a real value from `.env` appears. Never print values. Script `check:secrets`.
- [ ] Docs: local setup, iam app registration (`authenticated_url` = `<site>/admin/authenticated`), S3 public-read bucket, server variables, acceptance criteria.
- [ ] `npm test && npm run test:api && npm run test:e2e && npm run check:secrets` pass; `git status -- .output` clean; commit `docs: document the articles admin`.
