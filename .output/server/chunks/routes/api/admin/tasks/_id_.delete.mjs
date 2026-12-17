import { d as defineEventHandler, r as requireAdminSession, D as requireTask, E as dismissTask, T as TaskStateError, j as httpError, p as publishTaskEvent } from '../../../../nitro/nitro.mjs';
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

const _id__delete = defineEventHandler(async (event) => {
  await requireAdminSession(event);
  const task = await requireTask(event);
  try {
    await dismissTask(task.id);
  } catch (error) {
    if (error instanceof TaskStateError) throw httpError(409, "La tarea todav\xEDa no ha terminado");
    throw error;
  }
  publishTaskEvent({ id: task.id, type: task.type, status: "processed" });
  return { success: true };
});

export { _id__delete as default };
//# sourceMappingURL=_id_.delete.mjs.map
