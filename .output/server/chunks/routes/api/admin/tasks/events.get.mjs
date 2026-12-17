import { d as defineEventHandler, r as requireAdminSession, G as createEventStream, H as subscribeTaskEvents } from '../../../../nitro/nitro.mjs';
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

const HEARTBEAT_MS = 25e3;
const events_get = defineEventHandler(async (event) => {
  await requireAdminSession(event);
  const stream = createEventStream(event);
  const unsubscribe = subscribeTaskEvents((taskEvent) => {
    void stream.push({ event: "task.updated", data: JSON.stringify(taskEvent) });
  });
  const heartbeat = setInterval(() => void stream.push({ event: "heartbeat", data: "" }), HEARTBEAT_MS);
  stream.onClosed(async () => {
    clearInterval(heartbeat);
    unsubscribe();
    await stream.close();
  });
  return stream.send();
});

export { events_get as default };
//# sourceMappingURL=events.get.mjs.map
