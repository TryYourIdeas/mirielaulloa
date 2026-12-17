import { d as defineNuxtRouteMiddleware, e as executeAsync, n as navigateTo } from '../virtual/entry.mjs';
import { u as useAdminAuth } from './useAdminAuth-BFUgyV-g.mjs';
import 'nostics';
import 'nostics/formatters/ansi';
import 'vue';
import '../nitro/nitro.mjs';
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
import 'vue-router';
import '@vue/shared';
import 'pinia';
import 'unhead/plugins';
import 'unhead/utils';
import '@iconify/vue';
import 'vue/server-renderer';
import '../_/server.mjs';
import 'unhead/server';

//#region app/middleware/admin-auth.ts
var admin_auth_default = defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	const { isAdminAuthenticated, refresh } = useAdminAuth();
	[__temp, __restore] = executeAsync(() => refresh()), await __temp, __restore();
	if (!isAdminAuthenticated.value) return navigateTo({
		path: "/admin/login",
		query: { redirect: to.fullPath }
	});
});

export { admin_auth_default as default };
//# sourceMappingURL=admin-auth-Dn4WD6Ez.mjs.map
