import { d as defineEventHandler, r as requireAdminSession, D as requireTask, F as retryTask, p as publishTaskEvent, x as getTaskRunner, v as ActiveTaskError, T as TaskStateError, j as httpError } from '../../../../../nitro/nitro.mjs';
import { t as toTaskDto } from '../../../../../_/dto.mjs';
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

const retry_post = defineEventHandler(async (event) => {
  var _a;
  await requireAdminSession(event);
  const { id } = await requireTask(event);
  try {
    const task = await retryTask(id);
    publishTaskEvent({ id: task.id, type: task.type, status: task.status });
    (_a = getTaskRunner()) == null ? void 0 : _a.kick();
    return { task: toTaskDto(task) };
  } catch (error) {
    if (error instanceof ActiveTaskError || error instanceof TaskStateError) {
      throw httpError(409, "Esta tarea no se puede reintentar");
    }
    throw error;
  }
});

export { retry_post as default };
//# sourceMappingURL=retry.post.mjs.map
