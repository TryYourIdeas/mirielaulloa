import { d as defineEventHandler, r as requireAdminSession, a as requireArticle, b as db, i as articleTranslations, t as toTranslationDto } from '../../../../../nitro/nitro.mjs';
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

const index_get = defineEventHandler(async (event) => {
  await requireAdminSession(event);
  const { id } = await requireArticle(event);
  const rows = await db.select().from(articleTranslations).where(eq(articleTranslations.articleId, id));
  return { translations: rows.map(toTranslationDto) };
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
