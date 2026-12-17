import { d as defineEventHandler, B as createError, k as readBody, C as createIamSession } from '../../../../../nitro/nitro.mjs';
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

const testLogin_post = defineEventHandler(async (event) => {
  var _a;
  if (process.env.ALLOW_ADMIN_TEST_LOGIN !== "true") {
    throw createError({ statusCode: 404, statusMessage: "Not found" });
  }
  const email = (_a = await readBody(event)) == null ? void 0 : _a.email;
  if (typeof email !== "string" || !email) {
    throw createError({ statusCode: 400, statusMessage: "Email is required" });
  }
  await createIamSession(event, "admin", {
    username: email,
    email,
    accessToken: "test-access-token",
    refreshToken: "test-refresh-token",
    accessTokenExpiresAt: Date.now() + 15 * 60 * 1e3,
    appId: "test-app-id"
  });
  return { success: true };
});

export { testLogin_post as default };
//# sourceMappingURL=test-login.post.mjs.map
