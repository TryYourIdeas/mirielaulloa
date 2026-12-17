import { d as defineEventHandler, r as requireAdminSession, f as readArticleValues, b as db, c as articles, g as rethrowSlugConflict } from '../../../nitro/nitro.mjs';
import 'fnv1a-64';
import 'object-identity';
import 'drizzle-orm';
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

const index_post = defineEventHandler(async (event) => {
  await requireAdminSession(event);
  const values = await readArticleValues(event);
  try {
    const [created] = await db.insert(articles).values({ ...values, publishedAt: values.status === "published" ? /* @__PURE__ */ new Date() : null }).returning({ id: articles.id });
    return { article: created };
  } catch (error) {
    rethrowSlugConflict(error);
  }
});

export { index_post as default };
//# sourceMappingURL=index.post.mjs.map
