import { N as NuxtLink } from '../virtual/entry.mjs';
import { u as useAdminAuth } from './useAdminAuth-BFUgyV-g.mjs';
import { defineComponent, mergeProps, withCtx, createTextVNode, toDisplayString, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderList, ssrRenderComponent, ssrInterpolate } from 'vue/server-renderer';

//#region app/components/admin/AdminBreadcrumb.vue?vue&type=script&setup=true&lang.ts
var AdminBreadcrumb_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AdminBreadcrumb",
	__ssrInlineRender: true,
	props: { items: {} },
	setup(__props) {
		useAdminAuth();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtLink = NuxtLink;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "mb-6 flex items-center justify-between gap-4 text-sm" }, _attrs))}><nav aria-label="Ruta"><ol class="flex flex-wrap gap-2 text-ink-600"><!--[-->`);
			ssrRenderList(__props.items, (item, index) => {
				_push(`<li class="flex gap-2">`);
				if (item.to) _push(ssrRenderComponent(_component_NuxtLink, {
					to: item.to,
					class: "hover:text-clay-600"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`${ssrInterpolate(item.label)}`);
						else return [createTextVNode(toDisplayString(item.label), 1)];
					}),
					_: 2
				}, _parent));
				else _push(`<span aria-current="page" class="font-bold text-ink-900">${ssrInterpolate(item.label)}</span>`);
				if (index < __props.items.length - 1) _push(`<span aria-hidden="true">/</span>`);
				else _push(`<!---->`);
				_push(`</li>`);
			});
			_push(`<!--]--></ol></nav><button type="button" class="cursor-pointer text-ink-600 underline">Cerrar sesión</button></div>`);
		};
	}
});
//#endregion
//#region app/components/admin/AdminBreadcrumb.vue
var _sfc_setup = AdminBreadcrumb_vue_vue_type_script_setup_true_lang_default.setup;
AdminBreadcrumb_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/AdminBreadcrumb.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var AdminBreadcrumb_default = Object.assign(AdminBreadcrumb_vue_vue_type_script_setup_true_lang_default, { __name: "AdminBreadcrumb" });
//#endregion
//#region app/utils/adminStyles.ts
var adminField = "mt-1 w-full rounded-lg border border-sand-300 bg-white px-3 py-2 text-ink-900 disabled:opacity-50";
var adminLabel = "block text-sm font-bold text-ink-700";
var adminButton = "cursor-pointer rounded-full bg-ink-800 px-6 py-2.5 text-sm font-bold text-sand-50 hover:bg-clay-600 disabled:cursor-not-allowed disabled:opacity-40";
var adminButtonSecondary = "cursor-pointer rounded-full border border-sand-300 px-5 py-2 text-sm font-bold text-ink-800 hover:border-clay-500 disabled:opacity-40";

export { AdminBreadcrumb_default as A, adminLabel as a, adminField as b, adminButtonSecondary as c, adminButton as d };
//# sourceMappingURL=adminStyles-xWuzUhiE.mjs.map
