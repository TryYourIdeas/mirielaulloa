import { d as defineEventHandler, r as requireAdminSession, h as requireLocale, a as requireArticle, b as db, i as articleTranslations, j as httpError } from '../../../../../../nitro/nitro.mjs';
import { and, eq } from 'drizzle-orm';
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

const _locale__delete = defineEventHandler(async (event) => {
  await requireAdminSession(event);
  const locale = requireLocale(event);
  const { id } = await requireArticle(event);
  const deleted = await db.delete(articleTranslations).where(and(eq(articleTranslations.articleId, id), eq(articleTranslations.locale, locale))).returning({ id: articleTranslations.id });
  if (!deleted.length) throw httpError(404, "Esa traducci\xF3n no existe");
  return { success: true };
});

export { _locale__delete as default };
//# sourceMappingURL=_locale_.delete.mjs.map
