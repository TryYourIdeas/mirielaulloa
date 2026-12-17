import { d as defineEventHandler, r as requireAdminSession, a as requireArticle, f as readArticleValues, b as db, c as articles, g as rethrowSlugConflict } from '../../../../nitro/nitro.mjs';
import { eq } from 'drizzle-orm';
import 'fnv1a-64';
import 'object-identity';
import 'node:crypto';
import '@aws-sdk/client-s3';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'lru-cache';
import 'node:fs';
import 'node:path';
import 'consola';
import 'node:os';
import 'drizzle-orm/node-postgres/migrator';
import 'drizzle-orm/node-postgres';
import 'pg';
import 'drizzle-orm/postgres-js/migrator';
import 'drizzle-orm/postgres-js';
import 'postgres';
import 'drizzle-orm/pg-core';
import 'markdown-it';
import 'turndown';
import 'hast-util-from-html';
import 'hast-util-to-html';
import '@anthropic-ai/sdk';
import 'node:url';
import '@iconify/utils';
import 'node:dns';
import 'undici';
import 'sitemapd/parse';
import 'ipx';

const _id__patch = defineEventHandler(async (event) => {
  var _a;
  await requireAdminSession(event);
  const existing = await requireArticle(event);
  const values = await readArticleValues(event);
  const textChanged = values.title !== existing.title || values.description !== existing.description || values.body !== existing.body;
  try {
    const [updated] = await db.update(articles).set({
      ...values,
      publishedAt: (_a = existing.publishedAt) != null ? _a : values.status === "published" ? /* @__PURE__ */ new Date() : null,
      updatedAt: /* @__PURE__ */ new Date(),
      ...textChanged ? { textUpdatedAt: /* @__PURE__ */ new Date() } : {}
    }).where(eq(articles.id, existing.id)).returning({ id: articles.id, updatedAt: articles.updatedAt, textUpdatedAt: articles.textUpdatedAt });
    return { article: updated };
  } catch (error) {
    rethrowSlugConflict(error);
  }
});

export { _id__patch as default };
//# sourceMappingURL=_id_.patch.mjs.map
