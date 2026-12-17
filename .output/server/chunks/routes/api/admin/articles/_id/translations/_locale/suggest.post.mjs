import { d as defineEventHandler, r as requireAdminSession, h as requireLocale, a as requireArticle, s as getQuery, u as enqueueTask, A as ARTICLE_TRANSLATE_TASK, v as ActiveTaskError, w as dismissSucceededTask, p as publishTaskEvent, x as getTaskRunner, y as setResponseStatus, j as httpError } from '../../../../../../../nitro/nitro.mjs';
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

const suggest_post = defineEventHandler(async (event) => {
  var _a;
  const { email } = await requireAdminSession(event);
  const locale = requireLocale(event);
  const { id } = await requireArticle(event);
  const replace = getQuery(event).replace === "true";
  const input = {
    type: ARTICLE_TRANSLATE_TASK,
    payload: { articleId: id, locale },
    refType: "article",
    refId: id,
    refKey: locale,
    createdBy: email
  };
  try {
    let task;
    try {
      task = await enqueueTask(input);
    } catch (error) {
      if (!(error instanceof ActiveTaskError) || !replace || error.existing.status !== "succeeded") throw error;
      const dismissed = await dismissSucceededTask(error.existing.id);
      if (dismissed) publishTaskEvent({ id: dismissed.id, type: dismissed.type, status: "processed" });
      task = await enqueueTask(input);
    }
    publishTaskEvent({ id: task.id, type: task.type, status: task.status });
    (_a = getTaskRunner()) == null ? void 0 : _a.kick();
    setResponseStatus(event, 202);
    return { taskId: task.id };
  } catch (error) {
    if (!(error instanceof ActiveTaskError)) throw error;
    const { status } = error.existing;
    throw httpError(409, status === "succeeded" ? "Ya hay un borrador esperando revisi\xF3n" : "Ya se est\xE1 generando un borrador", { status });
  }
});

export { suggest_post as default };
//# sourceMappingURL=suggest.post.mjs.map
