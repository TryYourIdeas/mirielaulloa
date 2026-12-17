import { d as defineEventHandler, r as requireAdminSession, b as db, c as articles } from '../../../nitro/nitro.mjs';
import { desc } from 'drizzle-orm';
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
  const rows = await db.select({
    id: articles.id,
    slug: articles.slug,
    title: articles.title,
    description: articles.description,
    image: articles.image,
    category: articles.category,
    status: articles.status,
    updatedAt: articles.updatedAt
  }).from(articles).orderBy(desc(articles.updatedAt));
  return { articles: rows };
});

export { index_get as default };
//# sourceMappingURL=index.get.mjs.map
