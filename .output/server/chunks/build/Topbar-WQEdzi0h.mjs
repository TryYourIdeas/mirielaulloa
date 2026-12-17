import { i as useI18n, c as useRoute$1, N as NuxtLink } from '../virtual/entry.mjs';
import { defineComponent, computed, ref, watch, mergeProps, unref, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderAttr, ssrRenderList, ssrInterpolate, ssrRenderComponent, ssrRenderClass, ssrRenderStyle } from 'vue/server-renderer';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

//#region app/lib/cn.ts
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
//#endregion
//#region app/components/LanguageSwitch.vue?vue&type=script&setup=true&lang.ts
var LanguageSwitch_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LanguageSwitch",
	__ssrInlineRender: true,
	props: { dark: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		const { lang} = useI18n();
		const LANGS = [
			{
				id: "en",
				label: "EN"
			},
			{
				id: "es",
				label: "ES"
			},
			{
				id: "pt",
				label: "PT"
			}
		];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				role: "tablist",
				"aria-label": "Language",
				class: unref(cn)("inline-flex items-center gap-0.5 rounded-full border p-1 text-[11px] font-bold tracking-widest uppercase", __props.dark ? "border-white/15 bg-white/5 text-sand-200" : "border-sand-300 bg-sand-100 text-ink-600")
			}, _attrs))}><!--[-->`);
			ssrRenderList(LANGS, (l) => {
				_push(`<button role="tab" type="button"${ssrRenderAttr("aria-selected", unref(lang) === l.id)} class="${ssrRenderClass(unref(cn)("cursor-pointer rounded-full px-3 py-1.5 transition-all duration-300", unref(lang) === l.id ? __props.dark ? "bg-clay-500 text-sand-50 shadow-sm" : "bg-ink-800 text-sand-50 shadow-sm" : "hover:text-ink-950"))}">${ssrInterpolate(l.label)}</button>`);
			});
			_push(`<!--]--></div>`);
		};
	}
});
//#endregion
//#region app/components/LanguageSwitch.vue
var _sfc_setup$1 = LanguageSwitch_vue_vue_type_script_setup_true_lang_default.setup;
LanguageSwitch_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LanguageSwitch.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var LanguageSwitch_default = Object.assign(LanguageSwitch_vue_vue_type_script_setup_true_lang_default, { __name: "LanguageSwitch" });
//#endregion
//#region app/components/Topbar.vue?vue&type=script&setup=true&lang.ts
var Topbar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Topbar",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		const route = useRoute$1();
		const base = computed(() => route.path === "/" ? "" : "/");
		const NAV = [
			{
				labelKey: "areas",
				href: "#areas"
			},
			{
				labelKey: "ia",
				href: "#ai"
			},
			{
				labelKey: "maps",
				href: "#maps"
			},
			{
				labelKey: "journey",
				href: "#journey"
			},
			{
				labelKey: "publications",
				href: "#publications"
			}
		];
		const scrolled = ref(false);
		const open = ref(false);
		watch(open, (isOpen) => {
			(void 0).body.style.overflow = isOpen ? "hidden" : "";
		});
		function closeMenu() {
			open.value = false;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			const _component_LanguageSwitch = LanguageSwitch_default;
			_push(`<header${ssrRenderAttrs(mergeProps({ class: unref(cn)("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled.value ? "border-b border-sand-200/80 bg-sand-50/90 shadow-[0_10px_40px_-24px_rgba(20,35,28,0.35)] backdrop-blur-md" : "bg-transparent") }, _attrs))}><div class="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"><a${ssrRenderAttr("href", base.value || "#top")} class="group flex items-center gap-3"><span class="grid h-10 w-10 place-items-center rounded-full border border-clay-500/40 bg-clay-500/10 font-display text-lg font-semibold text-clay-600 transition-colors group-hover:bg-clay-500 group-hover:text-sand-50"> M </span><span class="leading-tight"><span class="block font-display text-[15px] font-semibold tracking-tight text-ink-900"> Miriela Ulloa </span><span class="block text-[10px] font-bold tracking-[0.22em] text-clay-600 uppercase"> Geologist · GIS · MSc </span></span></a><nav class="hidden items-center gap-5 xl:flex xl:gap-6" aria-label="Main"><!--[-->`);
			ssrRenderList(NAV, (item) => {
				_push(`<a${ssrRenderAttr("href", `${base.value}${item.href}`)} class="text-[13px] font-bold tracking-wide text-ink-700 transition-colors hover:text-clay-600">${ssrInterpolate(unref(t).nav[item.labelKey])}</a>`);
			});
			_push(`<!--]-->`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/articles",
				class: "text-[13px] font-bold tracking-wide text-ink-700 transition-colors hover:text-clay-600"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t).nav.articles)}`);
					else return [createTextVNode(toDisplayString(unref(t).nav.articles), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<a${ssrRenderAttr("href", `${base.value}#contact`)} class="rounded-full bg-ink-800 px-5 py-2.5 text-[13px] font-bold text-sand-50 shadow-sm transition-all duration-300 hover:bg-clay-600 hover:shadow-lg hover:shadow-clay-500/25">${ssrInterpolate(unref(t).nav.hire)}</a>`);
			_push(ssrRenderComponent(_component_LanguageSwitch, null, null, _parent));
			_push(`</nav><div class="flex items-center gap-3 xl:hidden">`);
			_push(ssrRenderComponent(_component_LanguageSwitch, null, null, _parent));
			_push(`<button type="button"${ssrRenderAttr("aria-label", open.value ? "Close menu" : "Open menu")}${ssrRenderAttr("aria-expanded", open.value)} class="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-sand-300 bg-sand-100"><span class="relative block h-3.5 w-5"><span class="${ssrRenderClass(unref(cn)("absolute left-0 top-0 h-0.5 w-full rounded bg-ink-900 transition-all duration-300", open.value && "top-1.5 rotate-45"))}"></span><span class="${ssrRenderClass(unref(cn)("absolute left-0 top-1.5 h-0.5 w-full rounded bg-ink-900 transition-all duration-300", open.value && "opacity-0"))}"></span><span class="${ssrRenderClass(unref(cn)("absolute left-0 top-3 h-0.5 w-full rounded bg-ink-900 transition-all duration-300", open.value && "top-1.5 -rotate-45"))}"></span></span></button></div></div><div class="${ssrRenderClass(unref(cn)("fixed inset-0 top-18 z-40 bg-sand-50 transition-all duration-400 xl:hidden", open.value ? "visible opacity-100" : "invisible opacity-0"))}"><nav class="flex h-full flex-col gap-2 overflow-y-auto px-6 pt-6 pb-10" aria-label="Mobile"><!--[-->`);
			ssrRenderList(NAV, (item, i) => {
				_push(`<a${ssrRenderAttr("href", `${base.value}${item.href}`)} style="${ssrRenderStyle({ transitionDelay: open.value ? `${80 + i * 60}ms` : "0ms" })}" class="${ssrRenderClass(unref(cn)("border-b border-sand-200 py-5 font-display text-3xl font-medium text-ink-900 transition-all duration-500 hover:text-clay-600", open.value ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"))}"><span class="mr-3 text-xs font-bold tracking-widest text-clay-500 align-top"> 0${ssrInterpolate(i + 1)}</span> ${ssrInterpolate(unref(t).nav[item.labelKey])}</a>`);
			});
			_push(`<!--]-->`);
			_push(ssrRenderComponent(_component_NuxtLink, {
				to: "/articles",
				class: "border-b border-sand-200 py-5 font-display text-3xl font-medium text-ink-900 hover:text-clay-600",
				onClick: closeMenu
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`${ssrInterpolate(unref(t).nav.articles)}`);
					else return [createTextVNode(toDisplayString(unref(t).nav.articles), 1)];
				}),
				_: 1
			}, _parent));
			_push(`<a${ssrRenderAttr("href", `${base.value}#contact`)} class="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-clay-600 px-7 py-4 text-sm font-bold text-sand-50">${ssrInterpolate(unref(t).nav.hire)} → </a></nav></div></header>`);
		};
	}
});
//#endregion
//#region app/components/Topbar.vue
var _sfc_setup = Topbar_vue_vue_type_script_setup_true_lang_default.setup;
Topbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Topbar.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var Topbar_default = Object.assign(Topbar_vue_vue_type_script_setup_true_lang_default, { __name: "Topbar" });

export { LanguageSwitch_default as L, Topbar_default as T, cn as c };
//# sourceMappingURL=Topbar-WQEdzi0h.mjs.map
