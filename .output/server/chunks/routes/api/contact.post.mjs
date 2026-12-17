import { d as defineEventHandler, k as readBody, O as validateContactPayload, B as createError, P as useRuntimeConfig } from '../../nitro/nitro.mjs';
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

const contact_post = defineEventHandler(async (event) => {
  const body = await readBody(event);
  const { valid, errors } = validateContactPayload(body);
  if (!valid) {
    throw createError({ statusCode: 400, statusMessage: errors.join(", ") });
  }
  const config = useRuntimeConfig();
  if (!config.contactApiEndpoint) {
    throw createError({ statusCode: 500, statusMessage: "Contact endpoint is not configured" });
  }
  const { name, email, message } = body;
  try {
    await $fetch(config.contactApiEndpoint, {
      method: "POST",
      headers: config.contactApiKey ? { Authorization: `Bearer ${config.contactApiKey}` } : void 0,
      body: { name, email, message, company: "mirielaulloa.com contact form" }
    });
  } catch {
    throw createError({ statusCode: 502, statusMessage: "Failed to deliver message" });
  }
  return { ok: true };
});

export { contact_post as default };
//# sourceMappingURL=contact.post.mjs.map
