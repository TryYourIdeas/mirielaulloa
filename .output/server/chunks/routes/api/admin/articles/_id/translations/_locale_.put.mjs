import { d as defineEventHandler, r as requireAdminSession, h as requireLocale, a as requireArticle, k as readBody, l as hasContent, j as httpError, n as hasActiveRunningTask, o as htmlToMarkdown, b as db, i as articleTranslations, q as markProcessed, p as publishTaskEvent, t as toTranslationDto } from '../../../../../../nitro/nitro.mjs';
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

const _locale__put = defineEventHandler(async (event) => {
  var _a;
  await requireAdminSession(event);
  const locale = requireLocale(event);
  const { id } = await requireArticle(event);
  const input = (_a = await readBody(event)) != null ? _a : {};
  const text = (value) => typeof value === "string" ? value.trim() : "";
  const title = text(input.title);
  const bodyHtml = text(input.bodyHtml);
  if (!title || !hasContent(bodyHtml)) throw httpError(400, "El t\xEDtulo y el texto son obligatorios");
  if (await hasActiveRunningTask("article", id, locale)) {
    throw httpError(409, "Se est\xE1 generando un borrador para este idioma. Espera a que termine.");
  }
  const values = {
    title,
    description: text(input.description) || null,
    body: htmlToMarkdown(bodyHtml),
    status: input.status === "published" ? "published" : "draft",
    updatedAt: /* @__PURE__ */ new Date()
  };
  const [row] = await db.insert(articleTranslations).values({ articleId: id, locale, ...values }).onConflictDoUpdate({ target: [articleTranslations.articleId, articleTranslations.locale], set: values }).returning();
  for (const task of await markProcessed("article", id, locale)) {
    publishTaskEvent({ id: task.id, type: task.type, status: "processed" });
  }
  return { translation: toTranslationDto(row) };
});

export { _locale__put as default };
//# sourceMappingURL=_locale_.put.mjs.map
