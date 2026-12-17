import { d as defineEventHandler, s as getQuery, b as db, J as publicColumns, c as articles, i as articleTranslations, K as translationJoin, N as CATEGORIES, L as translationLocale } from '../../nitro/nitro.mjs';
import { and, eq, desc } from 'drizzle-orm';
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

const index_get = defineEventHandler(async (event) => {
  const { lang, category } = getQuery(event);
  const known = CATEGORIES.includes(category) ? category : null;
  const rows = await db.select(publicColumns).from(articles).leftJoin(articleTranslations, translationJoin(translationLocale(lang))).where(and(eq(articles.status, "published"), known ? eq(articles.category, known) : void 0)).orderBy(desc(articles.publishedAt));
  return { articles: rows };
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
