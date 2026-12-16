# Admin section for articles — design

## Intent
Let the site owners write and publish articles from the browser, the way the News admin in
`../tryyourideas/web/home` does, without editing code or redeploying.

## Goals
- `/admin`: log in; list, create, edit, preview and delete articles.
- Public `/articles` and `/articles/[slug]`, linked from the top bar, published articles only.
- Spanish is the base language; English and Portuguese are optional translations.
- AI translation drafts (ES → EN, ES → PT), reviewed by a person before publishing.
- Categories.

## Non-goals
The reference's other admin sections (tenants, subscribers, tips, emails, tasks page, API keys,
env variables), article ratings, comments, newsletter, scheduled publishing.

## Anti-goals
- A secret ending up in `.output/` (it is committed and pushed to the server).
- The home page or the build depending on a reachable database.
- An AI draft becoming public without someone saving it.

## Approaches
| | Storage | Trade-off |
|---|---|---|
| **A. Reference stack (chosen)** | Postgres + S3 | Closest to the reference; a database and bucket to run |
| B. Lighter backend | SQLite + server disk | Nothing new to run; backups and single server |
| C. Markdown in `content/` | Git | Rejected: every publish needs a rebuild and deploy |

Chosen by the owner: **A**, with AI drafts and categories.

## Design

### Stack
Drizzle + postgres.js, AWS S3, `nuxt-iam-client` (`file:../tryyourideas/web/lib/nuxt-iam-client`),
Quill editor, Turndown (editor HTML → stored Markdown), Anthropic SDK. Code is copied and trimmed
from the reference, not shared with it.

Nuxt Content stays on SQLite. Articles live in their own Drizzle tables, so moving Content to
Postgres would add nothing and expose the `?` corruption bug the reference had to patch.

### Data
- `articles`: slug (unique), title, description, body (Markdown), author, image, category,
  status `draft|published`, published_at, created_at, updated_at. Text is Spanish.
- `article_translations`: article, locale `en|pt`, title, description, body, status. Unique per
  article and locale; deleted with the article.
- `background_tasks`: translation jobs (pending, running, succeeded, failed, processed).

Migrations run automatically on the first request, as in the reference.

### Categories (proposed list, fixed in code like the reference)
`geology` Geología · `exploration` Exploración mineral · `gis` SIG y cartografía ·
`ai` Inteligencia artificial · `news` Noticias. Labels in all three languages. The public list
can be filtered by category. No screen for managing categories.

### Public pages
Cards with image, title, description, category and date, in the visitor's language. A missing or
draft translation shows the Spanish text. Drafts return 404. Visual style follows the current
site; screens are mocked in Stitch first.

### Admin
- Login through tryyourideas ID. Only addresses in `ADMIN_EMAIL` (comma-separated, so more
  than one person) get in. Every admin API checks this on the server.
- Admin screens are in Spanish only and excluded from robots and the sitemap.
- Editor tabs: Español, English, Português. New articles are saved before translating.
- "Generate AI draft" queues a task; that language is read-only while it runs; the draft then
  loads into the form and is published only when saved. Failures show in the tab with a retry.
  Unsaved edits are never overwritten without confirmation.
- Images: JPEG, PNG, WebP or GIF up to 5 MB, uploaded to S3.

### Errors
Database down: article pages and admin show an error, the rest of the site works. (This needs the
login module's every-request database setup limited to admin paths.) S3 or
Anthropic not configured: that one action fails with a clear message. Duplicate slug: 409.

### Environment (`.env.example`, all read at runtime)
- Postgres: `DATABASE_URL`
- S3: `AWS_REGION`, `AWS_ACCESS_KEY_ID`, `AWS_SECRET_ACCESS_KEY`, `AWS_S3_BUCKET`,
  `AWS_S3_BUCKET_DIR`, `AWS_S3_BASE_URL`
- Login: `ADMIN_EMAIL`, `NUXT_IAM_URL`, `NUXT_IAM_APP_ID`, `NUXT_IAM_APP_SECRET`
- Translation: `ANTHROPIC_API_KEY`; optional `ANTHROPIC_BASE_URL`, `NEWS_TRANSLATION_MODEL`
  (default `claude-sonnet-5-5`), `NEWS_TRANSLATION_MAX_TOKENS`, `TASKS_*`
- Tests only, never in production: `ALLOW_ADMIN_TEST_LOGIN`

A `compose.yml` provides local Postgres. The owner handles the production database and bucket,
registering this site in iam, and setting these values on the server.

## Acceptance criteria
1. A listed admin can log in; anyone else gets 401 from every admin API.
2. An article can be created with an image and category, edited, previewed and deleted.
3. A draft is invisible publicly; publishing makes it appear without a rebuild.
4. An AI draft in EN or PT can be generated, edited, saved and seen in that language.
5. Without a published translation, visitors see Spanish.
6. `npm run build` succeeds with no database, and `.output/` contains no secret values.
7. Unit, component (with accessibility checks) and Playwright tests pass.

## Left to the builder
File layout, component breakdown, how the editor learns a task finished (events or polling).
The API is described in `docs/api/articles.openapi.yaml` before it is implemented.
