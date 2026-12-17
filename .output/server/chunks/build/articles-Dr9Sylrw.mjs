import { b as useHead$1, t as translations, a as useRequestFetch, f as useAsyncData, N as NuxtLink } from '../virtual/entry.mjs';
import { A as AdminBreadcrumb_default, d as adminButton } from './adminStyles-xWuzUhiE.mjs';
import { defineComponent, withAsyncContext, computed, ref, mergeProps, unref, withCtx, createTextVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr } from 'vue/server-renderer';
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
import './useAdminAuth-BFUgyV-g.mjs';

//#region app/pages/admin/articles/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		useHead$1({
			title: "Admin · Artículos",
			meta: [{
				name: "robots",
				content: "noindex"
			}]
		});
		const CATEGORY_LABELS = translations.es.articles.categories;
		const requestFetch = useRequestFetch();
		const { data, error, refresh } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("admin-articles", () => requestFetch("/api/admin/articles"))), __temp = await __temp, __restore(), __temp);
		const articles = computed(() => data.value?.articles ?? []);
		const deleteError = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminBreadcrumb = AdminBreadcrumb_default;
			const _component_NuxtLink = NuxtLink;
			_push(`<main${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-4xl px-5 py-10" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_AdminBreadcrumb, { items: [{ label: "Admin" }, { label: "Artículos" }] }, null, _parent));
			_push(`<div class="flex items-center justify-between gap-4"><h1 class="font-display text-4xl text-ink-900">Artículos</h1>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/admin/articles/new",
				class: "adminButton" in _ctx ? _ctx.adminButton : unref(adminButton)
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`Nuevo artículo`);
					else return [createTextVNode("Nuevo artículo")];
				}),
				_: 1
			}, _parent));
			_push(`</div>`);
			if (unref(deleteError)) _push(`<p role="alert" class="mt-4 text-clay-700">${ssrInterpolate(unref(deleteError))}</p>`);
			else _push(`<!---->`);
			if (unref(error)) _push(`<p role="alert" class="mt-8 text-clay-700">No se pudieron cargar los artículos.</p>`);
			else if (!unref(articles).length) _push(`<p class="mt-8 text-ink-600">Todavía no hay artículos.</p>`);
			else _push(`<!---->`);
			_push(`<ul class="mt-8 divide-y divide-sand-200"><!--[-->`);
			ssrRenderList(unref(articles), (article) => {
				_push(`<li class="flex gap-4 py-5">`);
				if (article.image) _push(`<img${ssrRenderAttr("src", article.image)} alt="" class="size-20 shrink-0 rounded-lg object-cover">`);
				else _push(`<!---->`);
				_push(`<div class="min-w-0 flex-1"><h2 class="font-display text-xl text-ink-900">${ssrInterpolate(article.title)}</h2><p class="text-sm text-ink-600">${ssrInterpolate(unref(CATEGORY_LABELS)[article.category])} · ${ssrInterpolate(article.status === "published" ? "Publicado" : "Borrador")}</p><div class="mt-2 flex gap-4 text-sm">`);
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: `/admin/articles/${article.id}`,
					class: "text-clay-600 underline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Editar`);
						else return [createTextVNode("Editar")];
					}),
					_: 2
				}, _parent));
				_push(ssrRenderComponent(_component_NuxtLink, {
					to: `/admin/articles/${article.id}/preview`,
					target: "_blank",
					class: "text-clay-600 underline"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`Vista previa`);
						else return [createTextVNode("Vista previa")];
					}),
					_: 2
				}, _parent));
				_push(`<button type="button" data-test="delete" class="cursor-pointer text-clay-700 underline">Eliminar</button></div></div></li>`);
			});
			_push(`<!--]--></ul></main>`);
		};
	}
});
//#endregion
//#region app/pages/admin/articles/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/articles/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var articles_default = index_vue_vue_type_script_setup_true_lang_default;

export { articles_default as default };
//# sourceMappingURL=articles-Dr9Sylrw.mjs.map
