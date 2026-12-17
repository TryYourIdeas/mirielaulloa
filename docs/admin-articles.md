# Articles and /admin

- Public: `/articles` and `/articles/<slug>` (published articles only).
- Admin: `/admin` (sign in with tryyourideas ID; only addresses in `ADMIN_EMAIL`).
- API: `docs/api/articles.openapi.yaml`.

## Local setup

```bash
docker compose up -d     # Postgres on localhost:5435
cp .env.example .env     # if you have no .env yet; otherwise add the new variables
npm install              # needs ../tryyourideas/web/lib/nuxt-iam-client next to this repository
npm run dev
```

Tables are created on the first request to an admin or article page.

To try the admin locally without iam, set `ALLOW_ADMIN_TEST_LOGIN=true` and `ADMIN_EMAIL=you@example.com`,
then run this in the browser console on the site and open `/admin`:

```js
fetch('/api/admin/auth/iam/test-login', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: 'you@example.com' }) })
```

**Never set `ALLOW_ADMIN_TEST_LOGIN` on a server: it lets anyone sign in as anyone.**

## Production checklist

1. **Postgres:** create a database and set `DATABASE_URL`.
2. **S3:** a bucket whose uploaded objects are publicly readable (bucket policy or CDN), and an identity
   allowed to `s3:PutObject` in it. Set the `AWS_*` variables; `AWS_S3_BASE_URL` is the public address.
3. **iam:** register the site as an app with `authenticated_url` = `https://mirielaulloa.com/admin/authenticated`.
   Set `NUXT_IAM_URL`, `NUXT_IAM_APP_ID`, `NUXT_IAM_APP_SECRET` and `ADMIN_EMAIL` (comma-separated).
4. **AI drafts:** set `ANTHROPIC_API_KEY`, and `ANTHROPIC_BASE_URL` if requests go through a proxy or gateway
   (leave it empty for Anthropic's own API).
5. The variables must be in the server process environment (for example the pm2 configuration): the built
   app does not read a `.env` file by itself (`npm run dev` and `npm run preview` do). To load one, start it
   with `node --env-file=.env .output/server/index.mjs`.
6. If a proxy sits in front, allow request bodies of at least 6 MB (nginx `client_max_body_size`) and do not
   buffer `/api/admin/tasks/events`.

Back up the database: the articles exist nowhere else.

## Tests

| Command | What it needs |
|---|---|
| `npm test` | nothing |
| `npm run test:api` | `docker compose up -d` |
| `npm run test:e2e` | `docker compose up -d`, port 4599 free |
| `npm run check:secrets` | nothing; builds outside `.output` and fails if a secret is baked in |

Secrets must never be read with `process.env` in `nuxt.config.ts`: the value is copied into `.output`,
which is committed on deploy.

## Behaviour worth knowing

- Spanish is the source. A missing or unpublished translation shows the Spanish text.
- An AI draft is only public after someone saves it as published.
- The editor offers only formatting that Markdown keeps (headings, bold, italic, lists, quotes, code, links).
- Failed translation tasks show their error in the language tab, with a retry button.
