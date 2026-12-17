import { f as useAsyncData, n as navigateTo, h as useRuntimeConfig, u as useState, a as useRequestFetch, $ as $fetch$2 } from '../virtual/entry.mjs';
import { u as useAdminAuth } from './useAdminAuth-BFUgyV-g.mjs';
import { defineComponent, withAsyncContext, mergeProps, computed, useSSRContext } from 'vue';
import { ssrRenderAttrs } from 'vue/server-renderer';
import 'nostics';
import 'nostics/formatters/ansi';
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
import '../_/server.mjs';
import 'unhead/server';

//#region ../tryyourideas/web/lib/nuxt-iam-client/src/runtime/composables/useAuth.ts
function useAuthImpl(instanceId) {
	const instanceConfig = useRuntimeConfig().public.iamClient[instanceId];
	if (!instanceConfig) throw new Error(`nuxt-iam-client: no configuration for instance "${instanceId}"`);
	const publicConfig = instanceConfig;
	const user = useState(`auth-user-${instanceId}`, () => null);
	const status = computed(() => user.value ? "authenticated" : "unauthenticated");
	const requestFetch = useRequestFetch();
	async function fetchSession() {
		const data = await requestFetch(`${publicConfig.routePrefix}/session`);
		user.value = data.user;
		return data.user;
	}
	async function logout() {
		await $fetch$2(`${publicConfig.routePrefix}/logout`, { method: "POST" });
		user.value = null;
		await navigateTo(publicConfig.afterLogoutPath);
	}
	return {
		user,
		status,
		fetchSession,
		logout
	};
}
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fiam-client-admin-composable.mjs
function useIamAuth() {
	return useAuthImpl("admin");
}
//#endregion
//#region app/pages/admin/authenticated.vue?vue&type=script&setup=true&lang.ts
var authenticated_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "authenticated",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { fetchSession } = useIamAuth();
		const { refresh, isAdminAuthenticated } = useAdminAuth();
		const { data: iamUser } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`admin-iam-session-${Date.now()}`, () => fetchSession())), __temp = await __temp, __restore(), __temp);
		[__temp, __restore] = withAsyncContext(() => refresh()), await __temp, __restore();
		[__temp, __restore] = withAsyncContext(() => navigateTo(isAdminAuthenticated.value ? "/admin" : {
			path: "/admin/not-authenticated",
			query: { email: iamUser.value?.email }
		})), await __temp, __restore();
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<p${ssrRenderAttrs(mergeProps({ class: "p-10 text-center text-ink-600" }, _attrs))}>Iniciando sesión…</p>`);
		};
	}
});
//#endregion
//#region app/pages/admin/authenticated.vue
var _sfc_setup = authenticated_vue_vue_type_script_setup_true_lang_default.setup;
authenticated_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/authenticated.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var authenticated_default = authenticated_vue_vue_type_script_setup_true_lang_default;

export { authenticated_default as default };
//# sourceMappingURL=authenticated-DPCdLvgE.mjs.map
