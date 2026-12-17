import { b as useHead$1, c as useRoute$1, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, computed, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderComponent } from 'vue/server-renderer';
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

//#region app/pages/admin/not-authenticated.vue?vue&type=script&setup=true&lang.ts
var not_authenticated_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "not-authenticated",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({
			title: "Admin · Sin acceso",
			meta: [{
				name: "robots",
				content: "noindex"
			}]
		});
		const route = useRoute$1();
		const email = computed(() => typeof route.query.email === "string" ? route.query.email : null);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<main${ssrRenderAttrs(mergeProps({ class: "grid min-h-screen place-items-center bg-sand-50 px-5" }, _attrs))}><div class="w-full max-w-md rounded-2xl border border-sand-200 bg-white p-8 text-center"><h1 class="mb-2 font-display text-3xl text-ink-900">Sin acceso</h1><p class="text-ink-600">Esa cuenta no tiene permiso para administrar el sitio.</p>`);
			if (unref(email)) _push(`<p class="mt-2 font-bold text-ink-900">${ssrInterpolate(unref(email))}</p>`);
			else _push(`<!---->`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/login",
				class: "mt-8 inline-block text-clay-600 underline"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Volver`);
					else return [createTextVNode("Volver")];
				}),
				_: 1
			}, _parent));
			_push(`</div></main>`);
		};
	}
});
//#endregion
//#region app/pages/admin/not-authenticated.vue
var _sfc_setup = not_authenticated_vue_vue_type_script_setup_true_lang_default.setup;
not_authenticated_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/not-authenticated.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var not_authenticated_default = not_authenticated_vue_vue_type_script_setup_true_lang_default;

export { not_authenticated_default as default };
//# sourceMappingURL=not-authenticated-Dwjx0hyW.mjs.map
