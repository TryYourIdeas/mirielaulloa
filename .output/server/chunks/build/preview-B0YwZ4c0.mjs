import { b as useHead$1, c as useRoute$1, a as useRequestFetch, f as useAsyncData } from '../virtual/entry.mjs';
import { defineComponent, withAsyncContext, mergeProps, unref, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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

//#region app/pages/admin/articles/[id]/preview.vue?vue&type=script&setup=true&lang.ts
var preview_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "preview",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		useHead$1({
			title: "Admin · Vista previa",
			meta: [{
				name: "robots",
				content: "noindex"
			}]
		});
		const route = useRoute$1();
		const requestFetch = useRequestFetch();
		const { data: article, error } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`admin-preview-${route.params.id}`, () => requestFetch(`/api/admin/articles/${route.params.id}`))), __temp = await __temp, __restore(), __temp);
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<main${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-3xl px-5 py-10" }, _attrs))}>`);
			if (unref(error) || !unref(article)) _push(`<p role="alert" class="text-clay-700">No se pudo cargar este artículo.</p>`);
			else {
				_push(`<article><h1 class="font-display text-5xl text-ink-900">${ssrInterpolate(unref(article).title)}</h1>`);
				if (unref(article).description) _push(`<p class="mt-4 text-lg text-ink-600">${ssrInterpolate(unref(article).description)}</p>`);
				else _push(`<!---->`);
				if (unref(article).image) _push(`<img${ssrRenderAttr("src", unref(article).image)} alt="" class="mt-8 w-full rounded-2xl">`);
				else _push(`<!---->`);
				_push(`<div class="article-body mt-8">${unref(article).bodyHtml ?? ""}</div></article>`);
			}
			_push(`</main>`);
		};
	}
});
//#endregion
//#region app/pages/admin/articles/[id]/preview.vue
var _sfc_setup = preview_vue_vue_type_script_setup_true_lang_default.setup;
preview_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/articles/[id]/preview.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var preview_default = preview_vue_vue_type_script_setup_true_lang_default;

export { preview_default as default };
//# sourceMappingURL=preview-B0YwZ4c0.mjs.map
