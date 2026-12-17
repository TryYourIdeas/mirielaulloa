import { d as defineEventHandler, b as db, c as articles, J as publicColumns, i as articleTranslations, K as translationJoin, L as translationLocale, s as getQuery, M as getRouterParam, j as httpError, m as markdownToHtml } from '../../../nitro/nitro.mjs';
import { sql, and, eq } from 'drizzle-orm';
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

const _slug__get = defineEventHandler(async (event) => {
  var _a;
  const [row] = await db.select({
    ...publicColumns,
    author: articles.author,
    body: sql`coalesce(${articleTranslations.body}, ${articles.body})`
  }).from(articles).leftJoin(articleTranslations, translationJoin(translationLocale(getQuery(event).lang))).where(and(eq(articles.slug, (_a = getRouterParam(event, "slug")) != null ? _a : ""), eq(articles.status, "published"))).limit(1);
  if (!row) throw httpError(404, "El art\xEDculo no existe");
  const { body, ...article } = row;
  return { ...article, bodyHtml: markdownToHtml(body) };
});

export { _slug__get as default };
//# sourceMappingURL=_slug_.get.mjs.map
