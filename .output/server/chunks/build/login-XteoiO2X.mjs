import { b as useHead$1 } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, useSSRContext } from 'vue';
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

//#region app/pages/admin/login.vue?vue&type=script&setup=true&lang.ts
var login_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "login",
	__ssrInlineRender: true,
	setup(__props) {
		useHead$1({
			title: "Admin · Iniciar sesión",
			meta: [{
				name: "robots",
				content: "noindex"
			}]
		});
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<main${ssrRenderAttrs(mergeProps({ class: "grid min-h-screen place-items-center bg-sand-50 px-5" }, _attrs))}><div class="w-full max-w-md rounded-2xl border border-sand-200 bg-white p-8 text-center"><h1 class="mb-2 font-display text-3xl text-ink-900">Administración</h1><p class="mb-8 text-ink-600">Inicia sesión con tu cuenta de tryyourideas ID.</p><a href="/api/admin/auth/iam/login" class="block rounded-full bg-ink-800 px-6 py-3 font-bold text-sand-50 hover:bg-clay-600"> Entrar con tryyourideas ID </a></div></main>`);
		};
	}
});
//#endregion
//#region app/pages/admin/login.vue
var _sfc_setup = login_vue_vue_type_script_setup_true_lang_default.setup;
login_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/login.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var login_default = login_vue_vue_type_script_setup_true_lang_default;

export { login_default as default };
//# sourceMappingURL=login-XteoiO2X.mjs.map
