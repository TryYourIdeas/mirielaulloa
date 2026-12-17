import { i as useI18n, c as useRoute$1, a as useRequestFetch, f as useAsyncData, j as createError$1, k as useSeoMeta$1, N as NuxtLink } from '../virtual/entry.mjs';
import { T as Topbar_default } from './Topbar-WQEdzi0h.mjs';
import { defineComponent, withAsyncContext, mergeProps, withCtx, unref, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr } from 'vue/server-renderer';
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
import 'clsx';
import 'tailwind-merge';

//#region app/pages/articles/[slug].vue?vue&type=script&setup=true&lang.ts
var _slug__vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "[slug]",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { t, lang} = useI18n();
		const route = useRoute$1();
		const slug = String(route.params.slug);
		const requestFetch = useRequestFetch();
		const { data: article, error } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`article-${slug}`, () => requestFetch(`/api/articles/${encodeURIComponent(slug)}`, { query: { lang: lang.value } }), { watch: [lang] })), __temp = await __temp, __restore(), __temp);
		if (error.value?.statusCode === 404) throw createError$1({
			statusCode: 404,
			statusMessage: "Page not found",
			fatal: true
		});
		useSeoMeta$1({
			title: () => article.value ? `${article.value.title} · Miriela Ulloa` : t.value.articles.title,
			description: () => article.value?.description ?? t.value.articles.intro,
			ogTitle: () => article.value?.title,
			ogImage: () => article.value?.image ?? void 0,
			ogType: "article"
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Topbar = Topbar_default;
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-sand-50" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_Topbar, null, null, _parent));
			_push(`<main class="mx-auto max-w-3xl px-5 pt-32 pb-20">`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/articles",
				class: "text-sm font-bold text-clay-600"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`← ${ssrInterpolate(unref(t).articles.back)}`);
					else return [createTextVNode("← " + toDisplayString(unref(t).articles.back), 1)];
				}),
				_: 1
			}, _parent));
			if (unref(error) || !unref(article)) _push(`<p role="alert" class="mt-10 text-clay-700">${ssrInterpolate(unref(t).articles.error)}</p>`);
			else {
				_push(`<article class="mt-8"><p class="text-[11px] font-extrabold tracking-[0.2em] text-clay-600 uppercase">${ssrInterpolate(unref(t).articles.categories[unref(article).category])}</p><h1 class="mt-3 font-display text-4xl leading-tight text-ink-900 sm:text-5xl">${ssrInterpolate(unref(article).title)}</h1>`);
				if (unref(article).author) _push(`<p class="mt-3 text-sm text-ink-500">${ssrInterpolate(unref(article).author)}</p>`);
				else _push(`<!---->`);
				if (unref(article).image) _push(`<img${ssrRenderAttr("src", unref(article).image)} alt="" class="mt-8 w-full rounded-2xl">`);
				else _push(`<!---->`);
				_push(`<div class="article-body mt-8">${unref(article).bodyHtml ?? ""}</div></article>`);
			}
			_push(`</main></div>`);
		};
	}
});
//#endregion
//#region app/pages/articles/[slug].vue
var _sfc_setup = _slug__vue_vue_type_script_setup_true_lang_default.setup;
_slug__vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/articles/[slug].vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _slug__default = _slug__vue_vue_type_script_setup_true_lang_default;

export { _slug__default as default };
//# sourceMappingURL=_slug_-ytofFqys.mjs.map
