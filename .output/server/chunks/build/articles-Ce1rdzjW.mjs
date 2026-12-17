import { i as useI18n, c as useRoute$1, a as useRequestFetch, f as useAsyncData, b as useHead$1, N as NuxtLink } from '../virtual/entry.mjs';
import { T as Topbar_default } from './Topbar-WQEdzi0h.mjs';
import { defineComponent, computed, withAsyncContext, mergeProps, unref, withCtx, createTextVNode, toDisplayString, openBlock, createBlock, createCommentVNode, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderAttr, ssrRenderList } from 'vue/server-renderer';
import { N as CATEGORIES } from '../nitro/nitro.mjs';
import 'nostics';
import 'nostics/formatters/ansi';
import 'vue-router';
import '@vue/shared';
import 'pinia';
import 'fnv1a-64';
import 'object-identity';
import 'unhead/plugins';
import 'unhead/utils';
import '@iconify/vue';
import '../_/server.mjs';
import 'unhead/server';
import 'clsx';
import 'tailwind-merge';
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

//#region app/components/ArticleCard.vue?vue&type=script&setup=true&lang.ts
var ArticleCard_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ArticleCard",
	__ssrInlineRender: true,
	props: { article: {} },
	setup(__props) {
		const props = __props;
		const { t, htmlLang } = useI18n();
		const date = computed(() => props.article.publishedAt ? new Intl.DateTimeFormat(htmlLang.value, {
			dateStyle: "long",
			timeZone: "UTC"
		}).format(new Date(props.article.publishedAt)) : "");
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(NuxtLink, mergeProps({
				to: `/articles/${__props.article.slug}`,
				class: "group flex h-full flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white transition-shadow hover:shadow-lg"
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						if (__props.article.image) _push(`<img${ssrRenderAttr("src", __props.article.image)} alt="" loading="lazy" class="aspect-video w-full object-cover"${_scopeId}>`);
						else _push(`<!---->`);
						_push(`<div class="flex flex-1 flex-col gap-3 p-6"${_scopeId}><p class="text-[11px] font-extrabold tracking-[0.2em] text-clay-600 uppercase"${_scopeId}>${ssrInterpolate(unref(t).articles.categories[__props.article.category])}</p><h2 class="font-display text-2xl leading-tight text-ink-900 group-hover:text-clay-600"${_scopeId}>${ssrInterpolate(__props.article.title)}</h2>`);
						if (__props.article.description) _push(`<p class="text-ink-600"${_scopeId}>${ssrInterpolate(__props.article.description)}</p>`);
						else _push(`<!---->`);
						if (__props.article.publishedAt) _push(`<time${ssrRenderAttr("datetime", __props.article.publishedAt)} class="mt-auto text-sm text-ink-500"${_scopeId}>${ssrInterpolate(unref(date))}</time>`);
						else _push(`<!---->`);
						_push(`</div>`);
					} else return [__props.article.image ? (openBlock(), createBlock("img", {
						key: 0,
						src: __props.article.image,
						alt: "",
						loading: "lazy",
						class: "aspect-video w-full object-cover"
					}, null, 8, ["src"])) : createCommentVNode("", true), createVNode("div", { class: "flex flex-1 flex-col gap-3 p-6" }, [
						createVNode("p", { class: "text-[11px] font-extrabold tracking-[0.2em] text-clay-600 uppercase" }, toDisplayString(unref(t).articles.categories[__props.article.category]), 1),
						createVNode("h2", { class: "font-display text-2xl leading-tight text-ink-900 group-hover:text-clay-600" }, toDisplayString(__props.article.title), 1),
						__props.article.description ? (openBlock(), createBlock("p", {
							key: 0,
							class: "text-ink-600"
						}, toDisplayString(__props.article.description), 1)) : createCommentVNode("", true),
						__props.article.publishedAt ? (openBlock(), createBlock("time", {
							key: 1,
							datetime: __props.article.publishedAt,
							class: "mt-auto text-sm text-ink-500"
						}, toDisplayString(unref(date)), 9, ["datetime"])) : createCommentVNode("", true)
					])];
				}),
				_: 1
			}, _parent));
		};
	}
});
//#endregion
//#region app/components/ArticleCard.vue
var _sfc_setup$1 = ArticleCard_vue_vue_type_script_setup_true_lang_default.setup;
ArticleCard_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ArticleCard.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var ArticleCard_default = Object.assign(ArticleCard_vue_vue_type_script_setup_true_lang_default, { __name: "ArticleCard" });
//#endregion
//#region app/pages/articles/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const { t, lang} = useI18n();
		const route = useRoute$1();
		const category = computed(() => CATEGORIES.find((key) => key === route.query.category));
		const requestFetch = useRequestFetch();
		const { data, error } = ([__temp, __restore] = withAsyncContext(() => useAsyncData("articles", () => requestFetch("/api/articles", { query: {
			lang: lang.value,
			category: category.value
		} }), { watch: [lang, category] })), __temp = await __temp, __restore(), __temp);
		useHead$1({
			title: () => `${t.value.articles.title} · Miriela Ulloa`,
			meta: [{
				name: "description",
				content: () => t.value.articles.intro
			}]
		});
		const chip = (active) => ["rounded-full border px-4 py-2 text-sm font-bold transition-colors", active ? "border-ink-800 bg-ink-800 text-sand-50" : "border-sand-300 text-ink-700 hover:border-clay-500"];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Topbar = Topbar_default;
			const _component_NuxtLink = NuxtLink;
			const _component_ArticleCard = ArticleCard_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen bg-sand-50" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_Topbar, null, null, _parent));
			_push(`<main class="mx-auto max-w-7xl px-5 pt-32 pb-20 sm:px-8"><h1 class="font-display text-5xl font-medium text-ink-900">${ssrInterpolate(unref(t).articles.title)}</h1><p class="mt-4 max-w-2xl text-lg text-ink-600">${ssrInterpolate(unref(t).articles.intro)}</p><nav class="mt-8 flex flex-wrap gap-2"${ssrRenderAttr("aria-label", unref(t).articles.title)}>`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/articles",
				class: chip(!unref(category)),
				"aria-current": !unref(category) ? "page" : void 0
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t).articles.all)}`);
					else return [createTextVNode(toDisplayString(unref(t).articles.all), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<!--[-->`);
			ssrRenderList(unref(CATEGORIES), (key) => {
				_push(ssrRenderComponent(_component_NuxtLink, {
					key,
					to: {
						path: "/articles",
						query: { category: key }
					},
					"data-category": key,
					class: chip(unref(category) === key),
					"aria-current": unref(category) === key ? "page" : void 0
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(unref(t).articles.categories[key])}`);
						else return [createTextVNode(toDisplayString(unref(t).articles.categories[key]), 1)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></nav>`);
			if (unref(error)) _push(`<p role="alert" class="mt-10 text-clay-700">${ssrInterpolate(unref(t).articles.error)}</p>`);
			else if (!unref(data)?.articles.length) _push(`<p class="mt-10 text-ink-600">${ssrInterpolate(unref(t).articles.empty)}</p>`);
			else {
				_push(`<ul class="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
				ssrRenderList(unref(data).articles, (article) => {
					_push(`<li>`);
					_push(ssrRenderComponent(_component_ArticleCard, { article }, null, _parent));
					_push(`</li>`);
				});
				_push(`<!--]--></ul>`);
			}
			_push(`</main></div>`);
		};
	}
});
//#endregion
//#region app/pages/articles/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/articles/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var articles_default = index_vue_vue_type_script_setup_true_lang_default;

export { articles_default as default };
//# sourceMappingURL=articles-Ce1rdzjW.mjs.map
