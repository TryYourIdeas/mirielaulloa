import { d as useI18n, L as LINKS } from '../virtual/entry.mjs';
import { defineComponent, mergeProps, ref, watch, unref, computed, withCtx, createVNode, toDisplayString, createTextVNode, openBlock, createBlock, Fragment, renderList, createCommentVNode, resolveDynamicComponent, renderSlot, useAttrs, reactive, useSSRContext } from 'vue';
import { p as publicAssetsURL } from '../nitro/nitro.mjs';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderClass, ssrRenderStyle, ssrRenderVNode, ssrRenderSlot, ssrIncludeBooleanAttr } from 'vue/server-renderer';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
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
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'lru-cache';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'consola';
import 'node:url';
import '@iconify/utils';
import 'node:dns';
import 'undici';
import 'sitemapd/parse';
import 'ipx';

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
var _sfc_setup$24 = LanguageSwitch_vue_vue_type_script_setup_true_lang_default.setup;
LanguageSwitch_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LanguageSwitch.vue");
	return _sfc_setup$24 ? _sfc_setup$24(props, ctx) : void 0;
};
var LanguageSwitch_default = Object.assign(LanguageSwitch_vue_vue_type_script_setup_true_lang_default, { __name: "LanguageSwitch" });
//#endregion
//#region app/components/Topbar.vue?vue&type=script&setup=true&lang.ts
var Topbar_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Topbar",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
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
		return (_ctx, _push, _parent, _attrs) => {
			const _component_LanguageSwitch = LanguageSwitch_default;
			_push(`<header${ssrRenderAttrs(mergeProps({ class: unref(cn)("fixed inset-x-0 top-0 z-50 transition-all duration-500", scrolled.value ? "border-b border-sand-200/80 bg-sand-50/90 shadow-[0_10px_40px_-24px_rgba(20,35,28,0.35)] backdrop-blur-md" : "bg-transparent") }, _attrs))}><div class="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8"><a href="#top" class="group flex items-center gap-3"><span class="grid h-10 w-10 place-items-center rounded-full border border-clay-500/40 bg-clay-500/10 font-display text-lg font-semibold text-clay-600 transition-colors group-hover:bg-clay-500 group-hover:text-sand-50"> M </span><span class="leading-tight"><span class="block font-display text-[15px] font-semibold tracking-tight text-ink-900"> Miriela Ulloa </span><span class="block text-[10px] font-bold tracking-[0.22em] text-clay-600 uppercase"> Geologist · GIS · MSc </span></span></a><nav class="hidden items-center gap-5 xl:flex xl:gap-6" aria-label="Main"><!--[-->`);
			ssrRenderList(NAV, (item) => {
				_push(`<a${ssrRenderAttr("href", item.href)} class="text-[13px] font-bold tracking-wide text-ink-700 transition-colors hover:text-clay-600">${ssrInterpolate(unref(t).nav[item.labelKey])}</a>`);
			});
			_push(`<!--]--><a href="#contact" class="rounded-full bg-ink-800 px-5 py-2.5 text-[13px] font-bold text-sand-50 shadow-sm transition-all duration-300 hover:bg-clay-600 hover:shadow-lg hover:shadow-clay-500/25">${ssrInterpolate(unref(t).nav.hire)}</a>`);
			_push(ssrRenderComponent(_component_LanguageSwitch, null, null, _parent));
			_push(`</nav><div class="flex items-center gap-3 xl:hidden">`);
			_push(ssrRenderComponent(_component_LanguageSwitch, null, null, _parent));
			_push(`<button type="button"${ssrRenderAttr("aria-label", open.value ? "Close menu" : "Open menu")}${ssrRenderAttr("aria-expanded", open.value)} class="relative grid h-11 w-11 cursor-pointer place-items-center rounded-full border border-sand-300 bg-sand-100"><span class="relative block h-3.5 w-5"><span class="${ssrRenderClass(unref(cn)("absolute left-0 top-0 h-0.5 w-full rounded bg-ink-900 transition-all duration-300", open.value && "top-1.5 rotate-45"))}"></span><span class="${ssrRenderClass(unref(cn)("absolute left-0 top-1.5 h-0.5 w-full rounded bg-ink-900 transition-all duration-300", open.value && "opacity-0"))}"></span><span class="${ssrRenderClass(unref(cn)("absolute left-0 top-3 h-0.5 w-full rounded bg-ink-900 transition-all duration-300", open.value && "top-1.5 -rotate-45"))}"></span></span></button></div></div><div class="${ssrRenderClass(unref(cn)("fixed inset-0 top-18 z-40 bg-sand-50 transition-all duration-400 xl:hidden", open.value ? "visible opacity-100" : "invisible opacity-0"))}"><nav class="flex h-full flex-col gap-2 overflow-y-auto px-6 pt-6 pb-10" aria-label="Mobile"><!--[-->`);
			ssrRenderList(NAV, (item, i) => {
				_push(`<a${ssrRenderAttr("href", item.href)} style="${ssrRenderStyle({ transitionDelay: open.value ? `${80 + i * 60}ms` : "0ms" })}" class="${ssrRenderClass(unref(cn)("border-b border-sand-200 py-5 font-display text-3xl font-medium text-ink-900 transition-all duration-500 hover:text-clay-600", open.value ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"))}"><span class="mr-3 text-xs font-bold tracking-widest text-clay-500 align-top"> 0${ssrInterpolate(i + 1)}</span> ${ssrInterpolate(unref(t).nav[item.labelKey])}</a>`);
			});
			_push(`<!--]--><a href="#contact" class="mt-6 inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-clay-600 px-7 py-4 text-sm font-bold text-sand-50">${ssrInterpolate(unref(t).nav.hire)} → </a></nav></div></header>`);
		};
	}
});
//#endregion
//#region app/components/Topbar.vue
var _sfc_setup$23 = Topbar_vue_vue_type_script_setup_true_lang_default.setup;
Topbar_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Topbar.vue");
	return _sfc_setup$23 ? _sfc_setup$23(props, ctx) : void 0;
};
var Topbar_default = Object.assign(Topbar_vue_vue_type_script_setup_true_lang_default, { __name: "Topbar" });
//#endregion
//#region app/components/TopoBackground.vue?vue&type=script&setup=true&lang.ts
var CELL = 15;
var COLS = 96;
var ROWS = 60;
var LEVELS = 14;
var Z_LO = .12;
var TopoBackground_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TopoBackground",
	__ssrInlineRender: true,
	props: {
		tone: { default: "sand" },
		className: {}
	},
	setup(__props) {
		const P = 97;
		function hash2(x, y) {
			let h = Math.imul(x, 374761393) + Math.imul(y, 668265263);
			h = Math.imul(h ^ h >>> 13, 1274126177);
			h ^= h >>> 16;
			return (h >>> 0) / 4294967296;
		}
		function smooth(t) {
			return t * t * (3 - 2 * t);
		}
		function vnoise(x, y) {
			const x0 = Math.floor(x);
			const y0 = Math.floor(y);
			const fx = x - x0;
			const fy = y - y0;
			const v00 = hash2(x0, y0);
			const v10 = hash2(x0 + 1, y0);
			const v01 = hash2(x0, y0 + 1);
			const v11 = hash2(x0 + 1, y0 + 1);
			const u = smooth(fx);
			const v = smooth(fy);
			return v00 + (v10 - v00) * u + (v01 - v00) * v + (v00 - v10 - v01 + v11) * u * v;
		}
		/** Ruido fractal centrado en ~0, rango aproximado [-1, 1] */
		function fbmC(x, y, octaves) {
			let sum = 0;
			let amp = 1;
			let freq = 1;
			let norm = 0;
			for (let o = 0; o < octaves; o++) {
				sum += (vnoise(x * freq, y * freq) * 2 - 1) * amp;
				norm += amp;
				amp *= .5;
				freq *= 2.1;
			}
			return sum / norm;
		}
		function gauss(x, y, cx, cy, s) {
			const dx = x - cx;
			const dy = y - cy;
			return Math.exp(-(dx * dx + dy * dy) / (2 * s * s));
		}
		function clamp01(t) {
			return t < 0 ? 0 : t > 1 ? 1 : t;
		}
		function sampleTerrain(x, y) {
			const wx = .16 * fbmC(x * 2.6 + 4.7, y * 2.6 - 1.3, 2);
			const wy = .16 * fbmC(x * 2.6 - 7.9, y * 2.6 + 3.1, 2);
			const xw = x + wx;
			const yw = y + wy;
			return (.85 * fbmC(xw * 1.9, yw * 1.9, 4) + 1.2 * gauss(xw, yw, .4, .37, .235) + .9 * gauss(xw, yw, .68, .67, .175) + .6 * gauss(xw, yw, .63, .2, .14) + .5 * gauss(xw, yw, .21, .73, .135) + .45 * gauss(xw, yw, .88, .45, .115) + .18 * fbmC(xw * 5.1 + 2.2, yw * 5.1 - 4.4, 3)) * smooth(clamp01((Math.min(Math.min(x, 1 - x), Math.min(y, 1 - y)) - .05) / .13));
		}
		function buildHeightField() {
			const H = /* @__PURE__ */ new Float64Array(5917);
			for (let j = 0; j <= ROWS; j++) for (let i = 0; i <= COLS; i++) H[j * P + i] = sampleTerrain(i / COLS, j / ROWS);
			return H;
		}
		function normalize(H) {
			let min = Infinity;
			let max = -Infinity;
			for (let k = 0; k < H.length; k++) {
				if (H[k] < min) min = H[k];
				if (H[k] > max) max = H[k];
			}
			const span = max - min || 1;
			const N = new Float64Array(H.length);
			for (let k = 0; k < H.length; k++) {
				const v = (H[k] - min) / span;
				N[k] = v < 0 ? 0 : v > 1 ? 1 : v;
			}
			return N;
		}
		function levelSegments(z, V) {
			const segs = [];
			for (let j = 0; j < ROWS; j++) for (let i = 0; i < COLS; i++) {
				const a = V[j * P + i];
				const b = V[j * P + i + 1];
				const c = V[(j + 1) * P + i + 1];
				const d = V[(j + 1) * P + i];
				const m = (a >= z ? 1 : 0) | (b >= z ? 2 : 0) | (c >= z ? 4 : 0) | (d >= z ? 8 : 0);
				if (m === 0 || m === 15) continue;
				const edge = (e) => {
					let t;
					switch (e) {
						case 0:
							t = (z - a) / (b - a);
							return [(i + t) * CELL, j * CELL];
						case 1:
							t = (z - b) / (c - b);
							return [(i + 1) * CELL, (j + t) * CELL];
						case 2:
							t = (z - d) / (c - d);
							return [(i + t) * CELL, (j + 1) * CELL];
						default:
							t = (z - a) / (d - a);
							return [i * CELL, (j + t) * CELL];
					}
				};
				const push = (e1, e2) => {
					segs.push([edge(e1), edge(e2)]);
				};
				switch (m) {
					case 1:
					case 14:
						push(0, 3);
						break;
					case 2:
					case 13:
						push(0, 1);
						break;
					case 4:
					case 11:
						push(1, 2);
						break;
					case 8:
					case 7:
						push(2, 3);
						break;
					case 3:
						push(3, 1);
						break;
					case 12:
						push(0, 2);
						break;
					case 6:
						push(1, 3);
						break;
					case 9:
						push(0, 2);
						break;
					case 5:
						if ((a + b + c + d) / 4 >= z) {
							push(0, 3);
							push(1, 2);
						} else {
							push(0, 1);
							push(2, 3);
						}
						break;
					default: if ((a + b + c + d) / 4 >= z) {
						push(0, 1);
						push(2, 3);
					} else {
						push(0, 3);
						push(1, 2);
					}
				}
			}
			return segs;
		}
		function chainSegments(segs) {
			const n = segs.length;
			const used = new Array(n).fill(false);
			const byEnd = /* @__PURE__ */ new Map();
			const keyOf = (p) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`;
			segs.forEach((s, i) => {
				for (const p of s) {
					const k = keyOf(p);
					const arr = byEnd.get(k);
					if (arr) arr.push(i);
					else byEnd.set(k, [i]);
				}
			});
			const chains = [];
			for (let start = 0; start < n; start++) {
				if (used[start]) continue;
				used[start] = true;
				const pts = [[segs[start][0][0], segs[start][0][1]], [segs[start][1][0], segs[start][1][1]]];
				let closed = false;
				let guard = 0;
				while (guard++ < n) {
					const tail = pts[pts.length - 1];
					const k = keyOf(tail);
					const cand = (byEnd.get(k) || []).find((ix) => !used[ix]);
					if (cand === void 0) break;
					used[cand] = true;
					const s = segs[cand];
					const other = keyOf(s[0]) === k ? s[1] : s[0];
					if (keyOf(other) === keyOf(pts[0])) {
						closed = true;
						break;
					}
					pts.push(other);
				}
				if (!closed) {
					guard = 0;
					while (guard++ < n) {
						const head = pts[0];
						const k = keyOf(head);
						const cand = (byEnd.get(k) || []).find((ix) => !used[ix]);
						if (cand === void 0) break;
						used[cand] = true;
						const s = segs[cand];
						const other = keyOf(s[0]) === k ? s[1] : s[0];
						pts.unshift(other);
					}
				}
				if (pts.length >= 6) chains.push({
					pts,
					closed
				});
			}
			return chains;
		}
		let cache = null;
		function buildContours() {
			const V = normalize(buildHeightField());
			const normalParts = [];
			const indexParts = [];
			const step = .78 / 13;
			for (let k = 0; k < LEVELS; k++) {
				const chains = chainSegments(levelSegments(Z_LO + k * step, V));
				const parts = [];
				for (const ch of chains) {
					let s = `M${ch.pts[0][0].toFixed(1)} ${ch.pts[0][1].toFixed(1)}`;
					for (let p = 1; p < ch.pts.length; p++) s += `L${ch.pts[p][0].toFixed(1)} ${ch.pts[p][1].toFixed(1)}`;
					if (ch.closed) s += "Z";
					parts.push(s);
				}
				const joined = parts.join("");
				if (k % 4 === 0) indexParts.push(joined);
				else normalParts.push(joined);
			}
			cache = {
				normal: normalParts.join(""),
				index: indexParts.join("")
			};
			return cache;
		}
		function getContours() {
			if (!cache) cache = buildContours();
			return cache;
		}
		const COLORS = {
			sand: {
				stroke: "#c9b187",
				normal: .2,
				index: .42
			},
			white: {
				stroke: "#efe7d8",
				normal: .15,
				index: .3
			}
		};
		const props = __props;
		const { normal, index } = getContours();
		const c = COLORS[props.tone];
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				"aria-hidden": "true",
				class: ["pointer-events-none absolute inset-0 overflow-hidden", __props.className]
			}, _attrs))}><svg class="h-full w-full" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none" focusable="false"><path${ssrRenderAttr("d", unref(normal))}${ssrRenderAttr("stroke", unref(c).stroke)} stroke-width="0.8"${ssrRenderAttr("opacity", unref(c).normal)}></path><path${ssrRenderAttr("d", unref(index))}${ssrRenderAttr("stroke", unref(c).stroke)} stroke-width="1.4"${ssrRenderAttr("opacity", unref(c).index)}></path></svg></div>`);
		};
	}
});
//#endregion
//#region app/components/TopoBackground.vue
var _sfc_setup$22 = TopoBackground_vue_vue_type_script_setup_true_lang_default.setup;
TopoBackground_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/TopoBackground.vue");
	return _sfc_setup$22 ? _sfc_setup$22(props, ctx) : void 0;
};
var TopoBackground_default = Object.assign(TopoBackground_vue_vue_type_script_setup_true_lang_default, { __name: "TopoBackground" });
//#endregion
//#region app/components/Reveal.vue?vue&type=script&setup=true&lang.ts
var Reveal_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Reveal",
	__ssrInlineRender: true,
	props: {
		delay: { default: 0 },
		as: { default: "div" }
	},
	setup(__props) {
		const props = __props;
		const visible = ref(false);
		const el = ref(null);
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderVNode(_push, createVNode(resolveDynamicComponent(props.as), mergeProps({
				ref_key: "el",
				ref: el,
				class: unref(cn)("reveal", { "is-visible": visible.value }),
				style: { "--reveal-delay": `${props.delay}ms` }
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}), _parent);
		};
	}
});
//#endregion
//#region app/components/Reveal.vue
var _sfc_setup$21 = Reveal_vue_vue_type_script_setup_true_lang_default.setup;
Reveal_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Reveal.vue");
	return _sfc_setup$21 ? _sfc_setup$21(props, ctx) : void 0;
};
var Reveal_default = Object.assign(Reveal_vue_vue_type_script_setup_true_lang_default, { __name: "Reveal" });
//#endregion
//#region app/components/ArrowUpRight.vue?vue&type=script&setup=true&lang.ts
var ArrowUpRight_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ArrowUpRight",
	__ssrInlineRender: true,
	setup(__props) {
		const attrs = useAttrs();
		const cls = computed(() => cn("h-4 w-4", typeof attrs.class === "string" ? attrs.class : ""));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true",
				class: cls.value
			}, _attrs))}><path d="M7 17 17 7"></path><path d="M8 7h9v9"></path></svg>`);
		};
	}
});
//#endregion
//#region app/components/ArrowUpRight.vue
var _sfc_setup$20 = ArrowUpRight_vue_vue_type_script_setup_true_lang_default.setup;
ArrowUpRight_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ArrowUpRight.vue");
	return _sfc_setup$20 ? _sfc_setup$20(props, ctx) : void 0;
};
var ArrowUpRight_default = Object.assign(ArrowUpRight_vue_vue_type_script_setup_true_lang_default, { __name: "ArrowUpRight" });
//#endregion
//#region app/components/LinkedInIcon.vue?vue&type=script&setup=true&lang.ts
var LinkedInIcon_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "LinkedInIcon",
	__ssrInlineRender: true,
	setup(__props) {
		const attrs = useAttrs();
		const cls = computed(() => cn("h-4 w-4", typeof attrs.class === "string" ? attrs.class : ""));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 24 24",
				fill: "currentColor",
				"aria-hidden": "true",
				class: cls.value
			}, _attrs))}><path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"></path></svg>`);
		};
	}
});
//#endregion
//#region app/components/LinkedInIcon.vue
var _sfc_setup$19 = LinkedInIcon_vue_vue_type_script_setup_true_lang_default.setup;
LinkedInIcon_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/LinkedInIcon.vue");
	return _sfc_setup$19 ? _sfc_setup$19(props, ctx) : void 0;
};
var LinkedInIcon_default = Object.assign(LinkedInIcon_vue_vue_type_script_setup_true_lang_default, { __name: "LinkedInIcon" });
//#endregion
//#region app/components/ArrowDown.vue?vue&type=script&setup=true&lang.ts
var ArrowDown_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ArrowDown",
	__ssrInlineRender: true,
	setup(__props) {
		const attrs = useAttrs();
		const cls = computed(() => cn("h-4 w-4", typeof attrs.class === "string" ? attrs.class : ""));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true",
				class: cls.value
			}, _attrs))}><path d="M12 5v14"></path><path d="m19 12-7 7-7-7"></path></svg>`);
		};
	}
});
//#endregion
//#region app/components/ArrowDown.vue
var _sfc_setup$18 = ArrowDown_vue_vue_type_script_setup_true_lang_default.setup;
ArrowDown_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ArrowDown.vue");
	return _sfc_setup$18 ? _sfc_setup$18(props, ctx) : void 0;
};
var ArrowDown_default = Object.assign(ArrowDown_vue_vue_type_script_setup_true_lang_default, { __name: "ArrowDown" });
//#endregion
//#region \0virtual:public?%2Fimages%2Fhero-geologist.jpg
var _virtual_public__2Fimages_2Fhero_geologist_default = publicAssetsURL("/images/hero-geologist.jpg");
//#endregion
//#region app/components/Hero.vue?vue&type=script&setup=true&lang.ts
var Hero_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Hero",
	__ssrInlineRender: true,
	setup(__props) {
		const { t, lang } = useI18n();
		const captionCountries = computed(() => lang.value === "en" ? "Cuba · Chile · Brazil" : "Cuba · Chile · Brasil");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_TopoBackground = TopoBackground_default;
			const _component_Reveal = Reveal_default;
			const _component_ArrowUpRight = ArrowUpRight_default;
			const _component_LinkedInIcon = LinkedInIcon_default;
			const _component_ArrowDown = ArrowDown_default;
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "top",
				class: "relative overflow-hidden pt-32 pb-16 sm:pt-40"
			}, _attrs))}>`);
			_push(ssrRenderComponent(_component_TopoBackground, { tone: "sand" }, null, _parent));
			_push(`<div aria-hidden="true" class="pointer-events-none absolute -top-32 -right-40 h-[480px] w-[480px] rounded-full bg-clay-200/40 blur-[120px]"></div><div aria-hidden="true" class="pointer-events-none absolute top-1/2 -left-48 h-[380px] w-[380px] rounded-full bg-gold-300/30 blur-[110px]"></div><div class="relative mx-auto max-w-7xl px-5 sm:px-8"><div class="grid items-center gap-14 lg:grid-cols-12 lg:gap-10"><div class="lg:col-span-6 xl:col-span-6">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div class="mb-7 inline-flex flex-wrap items-center gap-3"${_scopeId}><span class="rounded-full border border-ink-800/15 bg-sand-50/80 px-4 py-2 text-[11px] font-extrabold tracking-[0.24em] text-ink-800 uppercase shadow-sm"${_scopeId}>${ssrInterpolate(unref(t).hero.kicker)}</span><span class="inline-flex items-center gap-2 rounded-full border border-moss-500/30 bg-moss-500/10 px-3.5 py-2 text-[11px] font-bold text-moss-600"${_scopeId}><span class="relative flex h-2 w-2"${_scopeId}><span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss-500 opacity-60"${_scopeId}></span><span class="relative inline-flex h-2 w-2 rounded-full bg-moss-500"${_scopeId}></span></span> ${ssrInterpolate(unref(t).hero.availability)}</span></div>`);
					else return [createVNode("div", { class: "mb-7 inline-flex flex-wrap items-center gap-3" }, [createVNode("span", { class: "rounded-full border border-ink-800/15 bg-sand-50/80 px-4 py-2 text-[11px] font-extrabold tracking-[0.24em] text-ink-800 uppercase shadow-sm" }, toDisplayString(unref(t).hero.kicker), 1), createVNode("span", { class: "inline-flex items-center gap-2 rounded-full border border-moss-500/30 bg-moss-500/10 px-3.5 py-2 text-[11px] font-bold text-moss-600" }, [createVNode("span", { class: "relative flex h-2 w-2" }, [createVNode("span", { class: "absolute inline-flex h-full w-full animate-ping rounded-full bg-moss-500 opacity-60" }), createVNode("span", { class: "relative inline-flex h-2 w-2 rounded-full bg-moss-500" })]), createTextVNode(" " + toDisplayString(unref(t).hero.availability), 1)])])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 90 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<h1 class="font-display text-[13.5vw] leading-[0.98] font-medium tracking-tight text-ink-950 text-balance sm:text-7xl lg:text-[76px] xl:text-[84px]"${_scopeId}>${ssrInterpolate(unref(t).hero.titlePre)} <em class="relative text-clay-600 italic"${_scopeId}>${ssrInterpolate(unref(t).hero.titleAccent)} <svg aria-hidden="true" viewBox="0 0 220 12" class="absolute -bottom-2 left-0 w-full text-gold-400" fill="none"${_scopeId}><path d="M3 9c40-6 130-8 214-4" stroke="currentColor" stroke-width="4" stroke-linecap="round"${_scopeId}></path></svg></em> ${ssrInterpolate(unref(t).hero.titlePost)}</h1>`);
					else return [createVNode("h1", { class: "font-display text-[13.5vw] leading-[0.98] font-medium tracking-tight text-ink-950 text-balance sm:text-7xl lg:text-[76px] xl:text-[84px]" }, [
						createTextVNode(toDisplayString(unref(t).hero.titlePre) + " ", 1),
						createVNode("em", { class: "relative text-clay-600 italic" }, [createTextVNode(toDisplayString(unref(t).hero.titleAccent) + " ", 1), (openBlock(), createBlock("svg", {
							"aria-hidden": "true",
							viewBox: "0 0 220 12",
							class: "absolute -bottom-2 left-0 w-full text-gold-400",
							fill: "none"
						}, [createVNode("path", {
							d: "M3 9c40-6 130-8 214-4",
							stroke: "currentColor",
							"stroke-width": "4",
							"stroke-linecap": "round"
						})]))]),
						createTextVNode(" " + toDisplayString(unref(t).hero.titlePost), 1)
					])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 180 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="mt-8 max-w-xl text-[17px] leading-relaxed text-ink-600 sm:text-lg"${_scopeId}>${ssrInterpolate(unref(t).hero.lead)}</p>`);
					else return [createVNode("p", { class: "mt-8 max-w-xl text-[17px] leading-relaxed text-ink-600 sm:text-lg" }, toDisplayString(unref(t).hero.lead), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 260 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="mt-10 flex flex-wrap items-center gap-4"${_scopeId}><a href="#ai" class="group inline-flex items-center gap-2.5 rounded-full bg-ink-800 px-7 py-4 text-sm font-bold text-sand-50 shadow-lg shadow-ink-900/15 transition-all duration-300 hover:bg-clay-600 hover:shadow-clay-500/30"${_scopeId}>${ssrInterpolate(unref(t).hero.ctaPrimary)} `);
						_push(ssrRenderComponent(_component_ArrowUpRight, { class: "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" }, null, _parent, _scopeId));
						_push(`</a><a href="#contact" class="group inline-flex items-center gap-2.5 rounded-full border-2 border-ink-800/20 bg-transparent px-7 py-[14px] text-sm font-bold text-ink-900 transition-all duration-300 hover:border-clay-500 hover:text-clay-600"${_scopeId}>${ssrInterpolate(unref(t).hero.ctaSecondary)}</a></div>`);
					} else return [createVNode("div", { class: "mt-10 flex flex-wrap items-center gap-4" }, [createVNode("a", {
						href: "#ai",
						class: "group inline-flex items-center gap-2.5 rounded-full bg-ink-800 px-7 py-4 text-sm font-bold text-sand-50 shadow-lg shadow-ink-900/15 transition-all duration-300 hover:bg-clay-600 hover:shadow-clay-500/30"
					}, [createTextVNode(toDisplayString(unref(t).hero.ctaPrimary) + " ", 1), createVNode(_component_ArrowUpRight, { class: "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })]), createVNode("a", {
						href: "#contact",
						class: "group inline-flex items-center gap-2.5 rounded-full border-2 border-ink-800/20 bg-transparent px-7 py-[14px] text-sm font-bold text-ink-900 transition-all duration-300 hover:border-clay-500 hover:text-clay-600"
					}, toDisplayString(unref(t).hero.ctaSecondary), 1)])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 340 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] font-semibold text-ink-500"${_scopeId}><a${ssrRenderAttr("href", unref(LINKS).linkedin)} target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 transition-colors hover:text-clay-600"${_scopeId}>`);
						_push(ssrRenderComponent(_component_LinkedInIcon, { class: "h-[18px] w-[18px]" }, null, _parent, _scopeId));
						_push(` LinkedIn </a><a${ssrRenderAttr("href", unref(LINKS).spatialnode)} target="_blank" rel="noreferrer" class="inline-flex items-center gap-2 transition-colors hover:text-clay-600"${_scopeId}> SpatialNode `);
						_push(ssrRenderComponent(_component_ArrowUpRight, { class: "h-3.5 w-3.5" }, null, _parent, _scopeId));
						_push(`</a><span class="hidden items-center gap-2 text-[11px] font-extrabold tracking-[0.2em] uppercase sm:inline-flex"${_scopeId}>`);
						_push(ssrRenderComponent(_component_ArrowDown, { class: "h-4 w-4 animate-bounce text-clay-500" }, null, _parent, _scopeId));
						_push(` ${ssrInterpolate(unref(t).hero.scroll)}</span></div>`);
					} else return [createVNode("div", { class: "mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[13px] font-semibold text-ink-500" }, [
						createVNode("a", {
							href: unref(LINKS).linkedin,
							target: "_blank",
							rel: "noreferrer",
							class: "inline-flex items-center gap-2 transition-colors hover:text-clay-600"
						}, [createVNode(_component_LinkedInIcon, { class: "h-[18px] w-[18px]" }), createTextVNode(" LinkedIn ")], 8, ["href"]),
						createVNode("a", {
							href: unref(LINKS).spatialnode,
							target: "_blank",
							rel: "noreferrer",
							class: "inline-flex items-center gap-2 transition-colors hover:text-clay-600"
						}, [createTextVNode(" SpatialNode "), createVNode(_component_ArrowUpRight, { class: "h-3.5 w-3.5" })], 8, ["href"]),
						createVNode("span", { class: "hidden items-center gap-2 text-[11px] font-extrabold tracking-[0.2em] uppercase sm:inline-flex" }, [createVNode(_component_ArrowDown, { class: "h-4 w-4 animate-bounce text-clay-500" }), createTextVNode(" " + toDisplayString(unref(t).hero.scroll), 1)])
					])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="relative lg:col-span-6">`);
			_push(ssrRenderComponent(_component_Reveal, {
				delay: 200,
				class: "relative mx-auto max-w-[540px]"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div aria-hidden="true" class="absolute -inset-4 rotate-2 rounded-[2.8rem] border-2 border-dashed border-clay-400/40"${_scopeId}></div><figure class="relative overflow-hidden rounded-[2.4rem] shadow-2xl shadow-ink-900/25"${_scopeId}><img${ssrRenderAttr("src", _virtual_public__2Fimages_2Fhero_geologist_default)}${ssrRenderAttr("alt", unref(t).hero.imageCaption)} class="aspect-[4/4.6] w-full object-cover"${_scopeId}><figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 via-ink-950/30 to-transparent px-6 pt-16 pb-5 text-[13px] font-semibold text-sand-100"${_scopeId}>${ssrInterpolate(unref(t).hero.imageCaption)} · ${ssrInterpolate(captionCountries.value)}</figcaption></figure><div class="absolute -top-5 -left-3 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur sm:-left-8"${_scopeId}><p class="text-[10px] font-extrabold tracking-[0.18em] text-clay-500 uppercase"${_scopeId}>QGIS · ArcGIS</p><p class="mt-0.5 text-xs font-bold text-ink-800"${_scopeId}>${ssrInterpolate(unref(t).hero.chip1)}</p></div><div class="absolute top-1/3 -right-3 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur [animation-delay:1.4s] sm:-right-7"${_scopeId}><p class="text-[10px] font-extrabold tracking-[0.18em] text-gold-600 uppercase"${_scopeId}>Micromine</p><p class="mt-0.5 text-xs font-bold text-ink-800"${_scopeId}>${ssrInterpolate(unref(t).hero.chip3)}</p></div><div class="absolute -bottom-6 left-8 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur [animation-delay:2.2s]"${_scopeId}><p class="text-[10px] font-extrabold tracking-[0.18em] text-moss-600 uppercase"${_scopeId}>Geoscience ANALYST</p><p class="mt-0.5 text-xs font-bold text-ink-800"${_scopeId}>${ssrInterpolate(unref(t).hero.chip4)}</p></div>`);
					else return [
						createVNode("div", {
							"aria-hidden": "true",
							class: "absolute -inset-4 rotate-2 rounded-[2.8rem] border-2 border-dashed border-clay-400/40"
						}),
						createVNode("figure", { class: "relative overflow-hidden rounded-[2.4rem] shadow-2xl shadow-ink-900/25" }, [createVNode("img", {
							src: _virtual_public__2Fimages_2Fhero_geologist_default,
							alt: unref(t).hero.imageCaption,
							class: "aspect-[4/4.6] w-full object-cover"
						}, null, 8, ["alt"]), createVNode("figcaption", { class: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 via-ink-950/30 to-transparent px-6 pt-16 pb-5 text-[13px] font-semibold text-sand-100" }, toDisplayString(unref(t).hero.imageCaption) + " · " + toDisplayString(captionCountries.value), 1)]),
						createVNode("div", { class: "absolute -top-5 -left-3 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur sm:-left-8" }, [createVNode("p", { class: "text-[10px] font-extrabold tracking-[0.18em] text-clay-500 uppercase" }, "QGIS · ArcGIS"), createVNode("p", { class: "mt-0.5 text-xs font-bold text-ink-800" }, toDisplayString(unref(t).hero.chip1), 1)]),
						createVNode("div", { class: "absolute top-1/3 -right-3 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur [animation-delay:1.4s] sm:-right-7" }, [createVNode("p", { class: "text-[10px] font-extrabold tracking-[0.18em] text-gold-600 uppercase" }, "Micromine"), createVNode("p", { class: "mt-0.5 text-xs font-bold text-ink-800" }, toDisplayString(unref(t).hero.chip3), 1)]),
						createVNode("div", { class: "absolute -bottom-6 left-8 animate-float rounded-2xl border border-sand-200 bg-sand-50/95 px-4 py-3 shadow-xl shadow-ink-900/10 backdrop-blur [animation-delay:2.2s]" }, [createVNode("p", { class: "text-[10px] font-extrabold tracking-[0.18em] text-moss-600 uppercase" }, "Geoscience ANALYST"), createVNode("p", { class: "mt-0.5 text-xs font-bold text-ink-800" }, toDisplayString(unref(t).hero.chip4), 1)])
					];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 120 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<dl class="mt-24 grid grid-cols-2 gap-y-10 border-t-2 border-ink-900/10 pt-10 lg:grid-cols-4"${_scopeId}><!--[-->`);
						ssrRenderList(unref(t).stats, (s, i) => {
							_push(`<div class="${ssrRenderClass(i > 0 ? "lg:border-l lg:border-ink-900/10 lg:pl-10" : "")}"${_scopeId}><dt class="order-2 mt-2 block text-[13px] font-semibold text-ink-500"${_scopeId}>${ssrInterpolate(s.label)}</dt><dd class="order-1 font-display text-5xl font-medium tracking-tight text-ink-900 sm:text-[54px]"${_scopeId}>${ssrInterpolate(s.value)}</dd></div>`);
						});
						_push(`<!--]--></dl>`);
					} else return [createVNode("dl", { class: "mt-24 grid grid-cols-2 gap-y-10 border-t-2 border-ink-900/10 pt-10 lg:grid-cols-4" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(t).stats, (s, i) => {
						return openBlock(), createBlock("div", {
							key: i,
							class: i > 0 ? "lg:border-l lg:border-ink-900/10 lg:pl-10" : ""
						}, [createVNode("dt", { class: "order-2 mt-2 block text-[13px] font-semibold text-ink-500" }, toDisplayString(s.label), 1), createVNode("dd", { class: "order-1 font-display text-5xl font-medium tracking-tight text-ink-900 sm:text-[54px]" }, toDisplayString(s.value), 1)], 2);
					}), 128))])];
				}),
				_: 1
			}, _parent));
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region app/components/Hero.vue
var _sfc_setup$17 = Hero_vue_vue_type_script_setup_true_lang_default.setup;
Hero_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Hero.vue");
	return _sfc_setup$17 ? _sfc_setup$17(props, ctx) : void 0;
};
var Hero_default = Object.assign(Hero_vue_vue_type_script_setup_true_lang_default, { __name: "Hero" });
//#endregion
//#region app/components/Kicker.vue?vue&type=script&setup=true&lang.ts
var Kicker_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Kicker",
	__ssrInlineRender: true,
	props: { tone: { default: "clay" } },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<p${ssrRenderAttrs(mergeProps({ class: unref(cn)("mb-5 flex items-center gap-3 text-[11px] font-extrabold tracking-[0.28em] uppercase", __props.tone === "light" ? "text-sand-200" : __props.tone === "gold" ? "text-gold-600" : "text-clay-600") }, _attrs))}><span class="${ssrRenderClass(unref(cn)("inline-block h-[2px] w-10", __props.tone === "light" ? "bg-clay-400" : __props.tone === "gold" ? "bg-gold-400" : "bg-clay-500"))}"></span>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</p>`);
		};
	}
});
//#endregion
//#region app/components/Kicker.vue
var _sfc_setup$16 = Kicker_vue_vue_type_script_setup_true_lang_default.setup;
Kicker_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Kicker.vue");
	return _sfc_setup$16 ? _sfc_setup$16(props, ctx) : void 0;
};
var Kicker_default = Object.assign(Kicker_vue_vue_type_script_setup_true_lang_default, { __name: "Kicker" });
//#endregion
//#region app/components/SectionTitle.vue?vue&type=script&setup=true&lang.ts
var SectionTitle_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SectionTitle",
	__ssrInlineRender: true,
	props: { light: {
		type: Boolean,
		default: false
	} },
	setup(__props) {
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<h2${ssrRenderAttrs(mergeProps({ class: unref(cn)("font-display text-4xl leading-[1.05] font-medium tracking-tight text-balance sm:text-5xl lg:text-6xl", __props.light ? "text-sand-50" : "text-ink-900") }, _attrs))}>`);
			ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent);
			_push(`</h2>`);
		};
	}
});
//#endregion
//#region app/components/SectionTitle.vue
var _sfc_setup$15 = SectionTitle_vue_vue_type_script_setup_true_lang_default.setup;
SectionTitle_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SectionTitle.vue");
	return _sfc_setup$15 ? _sfc_setup$15(props, ctx) : void 0;
};
var SectionTitle_default = Object.assign(SectionTitle_vue_vue_type_script_setup_true_lang_default, { __name: "SectionTitle" });
//#endregion
//#region app/components/CheckDot.vue?vue&type=script&setup=true&lang.ts
var CheckDot_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "CheckDot",
	__ssrInlineRender: true,
	setup(__props) {
		const attrs = useAttrs();
		const cls = computed(() => cn("h-3.5 w-3.5", typeof attrs.class === "string" ? attrs.class : ""));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2.6",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true",
				class: cls.value
			}, _attrs))}><path d="M20 6 9 17l-5-5"></path></svg>`);
		};
	}
});
//#endregion
//#region app/components/CheckDot.vue
var _sfc_setup$14 = CheckDot_vue_vue_type_script_setup_true_lang_default.setup;
CheckDot_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/CheckDot.vue");
	return _sfc_setup$14 ? _sfc_setup$14(props, ctx) : void 0;
};
var CheckDot_default = Object.assign(CheckDot_vue_vue_type_script_setup_true_lang_default, { __name: "CheckDot" });
//#endregion
//#region \0virtual:public?%2Fimages%2Fai-geology.jpg
var _virtual_public__2Fimages_2Fai_geology_default = publicAssetsURL("/images/ai-geology.jpg");
//#endregion
//#region app/components/AiSection.vue?vue&type=script&setup=true&lang.ts
var AiSection_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "AiSection",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		const TILES = [
			"bg-clay-500/15 ring-clay-400/40",
			"bg-gold-500/15 ring-gold-400/40",
			"bg-moss-500/15 ring-moss-400/40",
			"bg-clay-300/15 ring-gold-300/40"
		];
		return (_ctx, _push, _parent, _attrs) => {
			const _component_TopoBackground = TopoBackground_default;
			const _component_Reveal = Reveal_default;
			const _component_Kicker = Kicker_default;
			const _component_SectionTitle = SectionTitle_default;
			const _component_CheckDot = CheckDot_default;
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "ai",
				class: "grain relative scroll-mt-24 overflow-hidden border-y border-white/5 bg-ink-950 text-sand-100"
			}, _attrs))}>`);
			_push(ssrRenderComponent(_component_TopoBackground, {
				tone: "white",
				className: "opacity-[0.45]"
			}, null, _parent));
			_push(`<span aria-hidden="true" class="pointer-events-none absolute top-6 right-4 font-display text-[11rem] leading-none font-semibold text-white/[0.04] select-none sm:right-10 sm:text-[16rem]"> 02 </span><div aria-hidden="true" class="pointer-events-none absolute -top-32 -right-24 h-[440px] w-[440px] rounded-full bg-gold-500/10 blur-[120px]"></div><div aria-hidden="true" class="pointer-events-none absolute -bottom-28 -left-28 h-[380px] w-[380px] rounded-full bg-clay-500/15 blur-[110px]"></div><div class="relative mx-auto max-w-7xl px-5 py-28 sm:px-8 lg:py-36"><div class="grid items-center gap-12 lg:grid-cols-12"><div class="lg:col-span-7">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_Kicker, { tone: "light" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).ia.kicker)}`);
								else return [createTextVNode(toDisplayString(unref(t).ia.kicker), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_SectionTitle, { light: "" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).ia.title)}`);
								else return [createTextVNode(toDisplayString(unref(t).ia.title), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_Kicker, { tone: "light" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).ia.kicker), 1)]),
						_: 1
					}), createVNode(_component_SectionTitle, { light: "" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).ia.title), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 130 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="mt-7 max-w-2xl text-[17px] leading-relaxed text-sand-200/90"${_scopeId}>${ssrInterpolate(unref(t).ia.lead)}</p>`);
					else return [createVNode("p", { class: "mt-7 max-w-2xl text-[17px] leading-relaxed text-sand-200/90" }, toDisplayString(unref(t).ia.lead), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="lg:col-span-5">`);
			_push(ssrRenderComponent(_component_Reveal, {
				delay: 200,
				class: "relative mx-auto max-w-[480px]"
			}, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<figure class="group relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-950/60 ring-1 ring-white/10"${_scopeId}><img${ssrRenderAttr("src", _virtual_public__2Fimages_2Fai_geology_default)}${ssrRenderAttr("alt", unref(t).ia.imageCaption)} loading="lazy" class="aspect-[4/3.1] w-full object-cover transition-transform duration-700 group-hover:scale-105"${_scopeId}><span class="absolute top-4 left-4 rounded-full border border-white/15 bg-ink-950/80 px-4 py-2 text-[10.5px] font-extrabold tracking-[0.18em] text-gold-300 uppercase backdrop-blur"${_scopeId}>${ssrInterpolate(unref(t).ia.badge)}</span><figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent px-5 pt-14 pb-4 text-[13px] font-semibold text-sand-200"${_scopeId}>${ssrInterpolate(unref(t).ia.imageCaption)}</figcaption></figure>`);
					else return [createVNode("figure", { class: "group relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-950/60 ring-1 ring-white/10" }, [
						createVNode("img", {
							src: _virtual_public__2Fimages_2Fai_geology_default,
							alt: unref(t).ia.imageCaption,
							loading: "lazy",
							class: "aspect-[4/3.1] w-full object-cover transition-transform duration-700 group-hover:scale-105"
						}, null, 8, ["alt"]),
						createVNode("span", { class: "absolute top-4 left-4 rounded-full border border-white/15 bg-ink-950/80 px-4 py-2 text-[10.5px] font-extrabold tracking-[0.18em] text-gold-300 uppercase backdrop-blur" }, toDisplayString(unref(t).ia.badge), 1),
						createVNode("figcaption", { class: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/90 to-transparent px-5 pt-14 pb-4 text-[13px] font-semibold text-sand-200" }, toDisplayString(unref(t).ia.imageCaption), 1)
					])];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div class="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4"><!--[-->`);
			ssrRenderList(unref(t).ia.items, (item, i) => {
				_push(ssrRenderComponent(_component_Reveal, {
					key: item.title,
					as: "article",
					delay: i * 90,
					class: "group flex flex-col rounded-[1.8rem] border border-white/10 bg-white/[0.045] p-7 backdrop-blur transition-all duration-300 hover:-translate-y-1.5 hover:border-gold-400/40 hover:bg-white/[0.08] hover:shadow-2xl hover:shadow-ink-950/50"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<span class="${ssrRenderClass(unref(cn)("mb-5 grid h-14 w-14 place-items-center rounded-2xl text-[26px] ring-1 transition-transform duration-300 group-hover:scale-110", TILES[i % TILES.length]))}"${_scopeId}>${ssrInterpolate(item.icon)}</span><h3 class="font-display text-[21px] leading-tight font-semibold text-sand-50"${_scopeId}>${ssrInterpolate(item.title)}</h3><p class="mt-2.5 text-[13.5px] leading-relaxed text-sand-300/85"${_scopeId}>${ssrInterpolate(item.copy)}</p><ul class="mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5"${_scopeId}><!--[-->`);
							ssrRenderList(item.points, (p) => {
								_push(`<li class="flex items-start gap-2.5 text-[12.5px] leading-snug font-semibold text-sand-200/90"${_scopeId}><span class="mt-[2px] grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300"${_scopeId}>`);
								_push(ssrRenderComponent(_component_CheckDot, { class: "h-3 w-3" }, null, _parent, _scopeId));
								_push(`</span> ${ssrInterpolate(p)}</li>`);
							});
							_push(`<!--]--></ul>`);
						} else return [
							createVNode("span", { class: unref(cn)("mb-5 grid h-14 w-14 place-items-center rounded-2xl text-[26px] ring-1 transition-transform duration-300 group-hover:scale-110", TILES[i % TILES.length]) }, toDisplayString(item.icon), 3),
							createVNode("h3", { class: "font-display text-[21px] leading-tight font-semibold text-sand-50" }, toDisplayString(item.title), 1),
							createVNode("p", { class: "mt-2.5 text-[13.5px] leading-relaxed text-sand-300/85" }, toDisplayString(item.copy), 1),
							createVNode("ul", { class: "mt-5 flex flex-col gap-2.5 border-t border-white/10 pt-5" }, [(openBlock(true), createBlock(Fragment, null, renderList(item.points, (p) => {
								return openBlock(), createBlock("li", {
									key: p,
									class: "flex items-start gap-2.5 text-[12.5px] leading-snug font-semibold text-sand-200/90"
								}, [createVNode("span", { class: "mt-[2px] grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-gold-400/15 text-gold-300" }, [createVNode(_component_CheckDot, { class: "h-3 w-3" })]), createTextVNode(" " + toDisplayString(p), 1)]);
							}), 128))])
						];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div>`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 120 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="relative mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-12 text-center"${_scopeId}><div aria-hidden="true" class="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent"${_scopeId}></div><p class="mb-6 text-[11px] font-extrabold tracking-[0.32em] text-sand-400 uppercase"${_scopeId}>${ssrInterpolate(unref(t).ia.formulaLabel)}</p><p class="flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-6"${_scopeId}><!--[-->`);
						ssrRenderList(unref(t).ia.formulaWords, (word, i) => {
							_push(`<span class="flex items-center gap-x-5 sm:gap-x-6"${_scopeId}>`);
							if (i > 0) _push(`<span aria-hidden="true" class="font-display text-3xl font-light text-clay-500 sm:text-4xl"${_scopeId}> + </span>`);
							else _push(`<!---->`);
							_push(`<span class="${ssrRenderClass(unref(cn)("font-display text-3xl font-medium tracking-tight sm:text-4xl lg:text-[44px]", word === "AI" ? "text-gold-300 italic" : i === unref(t).ia.formulaWords.length - 1 ? "text-clay-300" : "text-sand-50"))}"${_scopeId}>${ssrInterpolate(word)}</span></span>`);
						});
						_push(`<!--]--></p></div>`);
					} else return [createVNode("div", { class: "relative mt-14 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] px-6 py-12 text-center" }, [
						createVNode("div", {
							"aria-hidden": "true",
							class: "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold-400/60 to-transparent"
						}),
						createVNode("p", { class: "mb-6 text-[11px] font-extrabold tracking-[0.32em] text-sand-400 uppercase" }, toDisplayString(unref(t).ia.formulaLabel), 1),
						createVNode("p", { class: "flex flex-wrap items-center justify-center gap-x-5 gap-y-3 sm:gap-x-6" }, [(openBlock(true), createBlock(Fragment, null, renderList(unref(t).ia.formulaWords, (word, i) => {
							return openBlock(), createBlock("span", {
								key: word,
								class: "flex items-center gap-x-5 sm:gap-x-6"
							}, [i > 0 ? (openBlock(), createBlock("span", {
								key: 0,
								"aria-hidden": "true",
								class: "font-display text-3xl font-light text-clay-500 sm:text-4xl"
							}, " + ")) : createCommentVNode("", true), createVNode("span", { class: unref(cn)("font-display text-3xl font-medium tracking-tight sm:text-4xl lg:text-[44px]", word === "AI" ? "text-gold-300 italic" : i === unref(t).ia.formulaWords.length - 1 ? "text-clay-300" : "text-sand-50") }, toDisplayString(word), 3)]);
						}), 128))])
					])];
				}),
				_: 1
			}, _parent));
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region app/components/AiSection.vue
var _sfc_setup$13 = AiSection_vue_vue_type_script_setup_true_lang_default.setup;
AiSection_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/AiSection.vue");
	return _sfc_setup$13 ? _sfc_setup$13(props, ctx) : void 0;
};
var AiSection_default = Object.assign(AiSection_vue_vue_type_script_setup_true_lang_default, { __name: "AiSection" });
//#endregion
//#region \0virtual:public?%2Fimages%2Fcores.jpg
var _virtual_public__2Fimages_2Fcores_default = publicAssetsURL("/images/cores.jpg");
//#endregion
//#region app/components/Ways.vue?vue&type=script&setup=true&lang.ts
var Ways_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Ways",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Reveal = Reveal_default;
			const _component_Kicker = Kicker_default;
			const _component_SectionTitle = SectionTitle_default;
			const _component_CheckDot = CheckDot_default;
			const _component_TopoBackground = TopoBackground_default;
			const _component_ArrowDown = ArrowDown_default;
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "ways",
				class: "relative overflow-hidden"
			}, _attrs))}><div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"><div class="grid gap-14 lg:grid-cols-12"><div class="lg:col-span-5"><div class="lg:sticky lg:top-28">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_Kicker, { tone: "gold" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).ways.kicker)}`);
								else return [createTextVNode(toDisplayString(unref(t).ways.kicker), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_SectionTitle, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).ways.title)}`);
								else return [createTextVNode(toDisplayString(unref(t).ways.title), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_Kicker, { tone: "gold" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).ways.kicker), 1)]),
						_: 1
					}), createVNode(_component_SectionTitle, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).ways.title), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 120 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="mt-6 max-w-md text-[17px] leading-relaxed text-ink-600"${_scopeId}>${ssrInterpolate(unref(t).ways.intro)}</p>`);
					else return [createVNode("p", { class: "mt-6 max-w-md text-[17px] leading-relaxed text-ink-600" }, toDisplayString(unref(t).ways.intro), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 200 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<figure class="group relative mt-10 overflow-hidden rounded-[2rem] shadow-xl shadow-ink-900/15"${_scopeId}><img${ssrRenderAttr("src", _virtual_public__2Fimages_2Fcores_default)}${ssrRenderAttr("alt", unref(t).ways.imageCaption)} class="aspect-[4/3.1] w-full object-cover transition-transform duration-700 group-hover:scale-105"${_scopeId}><figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent px-5 pt-14 pb-4 text-[13px] font-semibold text-sand-100"${_scopeId}>${ssrInterpolate(unref(t).ways.imageCaption)}</figcaption><span class="absolute top-4 left-4 rounded-full bg-sand-50/90 px-4 py-2 font-display text-4xl font-semibold text-clay-600 shadow"${_scopeId}> 3 </span></figure>`);
					else return [createVNode("figure", { class: "group relative mt-10 overflow-hidden rounded-[2rem] shadow-xl shadow-ink-900/15" }, [
						createVNode("img", {
							src: _virtual_public__2Fimages_2Fcores_default,
							alt: unref(t).ways.imageCaption,
							class: "aspect-[4/3.1] w-full object-cover transition-transform duration-700 group-hover:scale-105"
						}, null, 8, ["alt"]),
						createVNode("figcaption", { class: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent px-5 pt-14 pb-4 text-[13px] font-semibold text-sand-100" }, toDisplayString(unref(t).ways.imageCaption), 1),
						createVNode("span", { class: "absolute top-4 left-4 rounded-full bg-sand-50/90 px-4 py-2 font-display text-4xl font-semibold text-clay-600 shadow" }, " 3 ")
					])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 280 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="mt-4 text-center text-[11px] font-extrabold tracking-[0.24em] text-ink-500 uppercase lg:text-left"${_scopeId}>${ssrInterpolate(unref(t).ways.miniTitle)}</p>`);
					else return [createVNode("p", { class: "mt-4 text-center text-[11px] font-extrabold tracking-[0.24em] text-ink-500 uppercase lg:text-left" }, toDisplayString(unref(t).ways.miniTitle), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div class="flex flex-col gap-6 lg:col-span-7"><!--[-->`);
			ssrRenderList(unref(t).ways.items, (way, i) => {
				_push(ssrRenderComponent(_component_Reveal, {
					key: way.num,
					as: "article",
					delay: i * 110,
					class: "group grid gap-6 rounded-[2rem] border border-sand-300/70 bg-sand-50 p-7 transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/60 hover:shadow-2xl hover:shadow-ink-900/10 sm:grid-cols-[auto_1fr] sm:p-9"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<div class="flex flex-row items-center gap-5 sm:flex-col sm:items-start"${_scopeId}><span class="font-display text-6xl leading-none font-light text-transparent sm:text-7xl [-webkit-text-stroke:1.5px_var(--color-clay-500)]"${_scopeId}>${ssrInterpolate(way.num)}</span><span class="h-px w-14 bg-sand-300 sm:hidden"${_scopeId}></span></div><div${_scopeId}><h3 class="font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-[27px]"${_scopeId}>${ssrInterpolate(way.title)}</h3><p class="mt-3 max-w-lg text-[15px] leading-relaxed text-ink-600"${_scopeId}>${ssrInterpolate(way.copy)}</p><ul class="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2"${_scopeId}><!--[-->`);
							ssrRenderList(way.points, (p) => {
								_push(`<li class="flex items-start gap-2.5 text-[13.5px] font-semibold text-ink-800"${_scopeId}><span class="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss-500/15 text-moss-600"${_scopeId}>`);
								_push(ssrRenderComponent(_component_CheckDot, null, null, _parent, _scopeId));
								_push(`</span> ${ssrInterpolate(p)}</li>`);
							});
							_push(`<!--]--></ul></div>`);
						} else return [createVNode("div", { class: "flex flex-row items-center gap-5 sm:flex-col sm:items-start" }, [createVNode("span", { class: "font-display text-6xl leading-none font-light text-transparent sm:text-7xl [-webkit-text-stroke:1.5px_var(--color-clay-500)]" }, toDisplayString(way.num), 1), createVNode("span", { class: "h-px w-14 bg-sand-300 sm:hidden" })]), createVNode("div", null, [
							createVNode("h3", { class: "font-display text-2xl font-semibold tracking-tight text-ink-900 sm:text-[27px]" }, toDisplayString(way.title), 1),
							createVNode("p", { class: "mt-3 max-w-lg text-[15px] leading-relaxed text-ink-600" }, toDisplayString(way.copy), 1),
							createVNode("ul", { class: "mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(way.points, (p) => {
								return openBlock(), createBlock("li", {
									key: p,
									class: "flex items-start gap-2.5 text-[13.5px] font-semibold text-ink-800"
								}, [createVNode("span", { class: "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss-500/15 text-moss-600" }, [createVNode(_component_CheckDot)]), createTextVNode(" " + toDisplayString(p), 1)]);
							}), 128))])
						])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></div></div><div class="px-5 pb-24 sm:px-8 lg:pb-32">`);
			_push(ssrRenderComponent(_component_Reveal, { class: "mx-auto max-w-7xl" }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-clay-600 via-clay-500 to-gold-500 px-7 py-14 text-center shadow-2xl shadow-clay-600/25 sm:px-12 lg:py-20"${_scopeId}>`);
						_push(ssrRenderComponent(_component_TopoBackground, {
							tone: "white",
							className: "opacity-[0.55]"
						}, null, _parent, _scopeId));
						_push(`<div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.22),transparent_45%)]"${_scopeId}></div><h2 class="relative mx-auto max-w-3xl font-display text-3xl leading-tight font-medium text-sand-50 text-balance sm:text-5xl"${_scopeId}>${ssrInterpolate(unref(t).ctaBand.title)}</h2><p class="relative mx-auto mt-4 max-w-xl text-[15px] font-medium text-clay-100 sm:text-base"${_scopeId}>${ssrInterpolate(unref(t).ctaBand.copy)}</p><a href="#contact" class="group relative mt-9 inline-flex items-center gap-3 rounded-full bg-sand-50 px-8 py-4 text-sm font-extrabold text-clay-700 shadow-xl transition-all duration-300 hover:scale-[1.03] hover:bg-sand-100"${_scopeId}>${ssrInterpolate(unref(t).ctaBand.btn)} <span class="grid h-7 w-7 place-items-center rounded-full bg-clay-500 text-sand-50 transition-transform duration-300 group-hover:translate-y-1"${_scopeId}>`);
						_push(ssrRenderComponent(_component_ArrowDown, { class: "h-4 w-4" }, null, _parent, _scopeId));
						_push(`</span></a></div>`);
					} else return [createVNode("div", { class: "relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-clay-600 via-clay-500 to-gold-500 px-7 py-14 text-center shadow-2xl shadow-clay-600/25 sm:px-12 lg:py-20" }, [
						createVNode(_component_TopoBackground, {
							tone: "white",
							className: "opacity-[0.55]"
						}),
						createVNode("div", {
							"aria-hidden": "true",
							class: "absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,255,255,0.22),transparent_45%)]"
						}),
						createVNode("h2", { class: "relative mx-auto max-w-3xl font-display text-3xl leading-tight font-medium text-sand-50 text-balance sm:text-5xl" }, toDisplayString(unref(t).ctaBand.title), 1),
						createVNode("p", { class: "relative mx-auto mt-4 max-w-xl text-[15px] font-medium text-clay-100 sm:text-base" }, toDisplayString(unref(t).ctaBand.copy), 1),
						createVNode("a", {
							href: "#contact",
							class: "group relative mt-9 inline-flex items-center gap-3 rounded-full bg-sand-50 px-8 py-4 text-sm font-extrabold text-clay-700 shadow-xl transition-all duration-300 hover:scale-[1.03] hover:bg-sand-100"
						}, [createTextVNode(toDisplayString(unref(t).ctaBand.btn) + " ", 1), createVNode("span", { class: "grid h-7 w-7 place-items-center rounded-full bg-clay-500 text-sand-50 transition-transform duration-300 group-hover:translate-y-1" }, [createVNode(_component_ArrowDown, { class: "h-4 w-4" })])])
					])];
				}),
				_: 1
			}, _parent));
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region app/components/Ways.vue
var _sfc_setup$12 = Ways_vue_vue_type_script_setup_true_lang_default.setup;
Ways_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Ways.vue");
	return _sfc_setup$12 ? _sfc_setup$12(props, ctx) : void 0;
};
var Ways_default = Object.assign(Ways_vue_vue_type_script_setup_true_lang_default, { __name: "Ways" });
//#endregion
//#region app/components/Areas.vue?vue&type=script&setup=true&lang.ts
var Areas_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Areas",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		const active = ref("all");
		const items = computed(() => active.value === "all" ? t.value.areas.items : t.value.areas.items.filter((it) => it.cat === active.value));
		function select(id) {
			active.value = id;
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_TopoBackground = TopoBackground_default;
			const _component_Reveal = Reveal_default;
			const _component_Kicker = Kicker_default;
			const _component_SectionTitle = SectionTitle_default;
			const _component_CheckDot = CheckDot_default;
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "areas",
				class: "relative border-t border-sand-200 bg-sand-50"
			}, _attrs))}>`);
			_push(ssrRenderComponent(_component_TopoBackground, { tone: "sand" }, null, _parent));
			_push(`<div class="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"><div class="grid gap-8 lg:grid-cols-12 lg:items-end"><div class="lg:col-span-7">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_Kicker, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).areas.kicker)}`);
								else return [createTextVNode(toDisplayString(unref(t).areas.kicker), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_SectionTitle, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).areas.title)}`);
								else return [createTextVNode(toDisplayString(unref(t).areas.title), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_Kicker, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).areas.kicker), 1)]),
						_: 1
					}), createVNode(_component_SectionTitle, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).areas.title), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="lg:col-span-5">`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 120 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto"${_scopeId}>${ssrInterpolate(unref(t).areas.intro)}</p>`);
					else return [createVNode("p", { class: "max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto" }, toDisplayString(unref(t).areas.intro), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 160 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div role="tablist"${ssrRenderAttr("aria-label", unref(t).areas.title)} class="mt-10 flex flex-wrap gap-2.5"${_scopeId}><!--[-->`);
						ssrRenderList(unref(t).areas.chips, (chip) => {
							_push(`<button role="tab" type="button"${ssrRenderAttr("aria-selected", active.value === chip.id)} class="${ssrRenderClass(unref(cn)("cursor-pointer rounded-full border px-5 py-2.5 text-[12.5px] font-bold tracking-wide transition-all duration-300", active.value === chip.id ? "border-ink-800 bg-ink-800 text-sand-50 shadow-md shadow-ink-900/20" : "border-sand-300 bg-sand-50 text-ink-700 hover:-translate-y-0.5 hover:border-clay-500 hover:text-clay-600"))}"${_scopeId}>${ssrInterpolate(chip.label)}</button>`);
						});
						_push(`<!--]--></div>`);
					} else return [createVNode("div", {
						role: "tablist",
						"aria-label": unref(t).areas.title,
						class: "mt-10 flex flex-wrap gap-2.5"
					}, [(openBlock(true), createBlock(Fragment, null, renderList(unref(t).areas.chips, (chip) => {
						return openBlock(), createBlock("button", {
							key: chip.id,
							role: "tab",
							type: "button",
							"aria-selected": active.value === chip.id,
							class: unref(cn)("cursor-pointer rounded-full border px-5 py-2.5 text-[12.5px] font-bold tracking-wide transition-all duration-300", active.value === chip.id ? "border-ink-800 bg-ink-800 text-sand-50 shadow-md shadow-ink-900/20" : "border-sand-300 bg-sand-50 text-ink-700 hover:-translate-y-0.5 hover:border-clay-500 hover:text-clay-600"),
							onClick: ($event) => select(chip.id)
						}, toDisplayString(chip.label), 11, ["aria-selected", "onClick"]);
					}), 128))], 8, ["aria-label"])];
				}),
				_: 1
			}, _parent));
			_push(`<div class="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3"><!--[-->`);
			ssrRenderList(items.value, (item, i) => {
				_push(ssrRenderComponent(_component_Reveal, {
					key: `${active.value}-${item.title}`,
					as: "article",
					delay: i * 80,
					class: "group relative flex flex-col overflow-hidden rounded-[1.8rem] border border-sand-300/80 bg-sand-50 p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-clay-400/70 hover:shadow-2xl hover:shadow-ink-900/10"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<span aria-hidden="true" class="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-clay-500/8 transition-transform duration-500 group-hover:scale-[2.2]"${_scopeId}></span><div class="mb-5 flex items-center justify-between"${_scopeId}><span class="grid h-12 w-12 place-items-center rounded-2xl bg-sand-100 text-2xl shadow-inner ring-1 ring-sand-300/70"${_scopeId}>${ssrInterpolate(item.icon)}</span><span class="rounded-full bg-ink-800/5 px-3.5 py-1.5 text-[10.5px] font-extrabold tracking-[0.14em] text-ink-600 uppercase"${_scopeId}>${ssrInterpolate(unref(t).areas.chips.find((c) => c.id === item.cat)?.label)}</span></div><h3 class="font-display text-[22px] font-semibold tracking-tight text-ink-900"${_scopeId}>${ssrInterpolate(item.title)}</h3><p class="mt-2.5 text-[14px] leading-relaxed text-ink-600"${_scopeId}>${ssrInterpolate(item.copy)}</p><ul class="mt-5 flex flex-col gap-2.5 border-t border-dashed border-sand-300 pt-5"${_scopeId}><!--[-->`);
							ssrRenderList(item.points, (p) => {
								_push(`<li class="flex items-start gap-2.5 text-[13.5px] font-semibold text-ink-800"${_scopeId}><span class="mt-[3px] grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-clay-500/12 text-clay-600"${_scopeId}>`);
								_push(ssrRenderComponent(_component_CheckDot, { class: "h-3 w-3" }, null, _parent, _scopeId));
								_push(`</span> ${ssrInterpolate(p)}</li>`);
							});
							_push(`<!--]--></ul>`);
						} else return [
							createVNode("span", {
								"aria-hidden": "true",
								class: "absolute -top-10 -right-10 h-28 w-28 rounded-full bg-clay-500/8 transition-transform duration-500 group-hover:scale-[2.2]"
							}),
							createVNode("div", { class: "mb-5 flex items-center justify-between" }, [createVNode("span", { class: "grid h-12 w-12 place-items-center rounded-2xl bg-sand-100 text-2xl shadow-inner ring-1 ring-sand-300/70" }, toDisplayString(item.icon), 1), createVNode("span", { class: "rounded-full bg-ink-800/5 px-3.5 py-1.5 text-[10.5px] font-extrabold tracking-[0.14em] text-ink-600 uppercase" }, toDisplayString(unref(t).areas.chips.find((c) => c.id === item.cat)?.label), 1)]),
							createVNode("h3", { class: "font-display text-[22px] font-semibold tracking-tight text-ink-900" }, toDisplayString(item.title), 1),
							createVNode("p", { class: "mt-2.5 text-[14px] leading-relaxed text-ink-600" }, toDisplayString(item.copy), 1),
							createVNode("ul", { class: "mt-5 flex flex-col gap-2.5 border-t border-dashed border-sand-300 pt-5" }, [(openBlock(true), createBlock(Fragment, null, renderList(item.points, (p) => {
								return openBlock(), createBlock("li", {
									key: p,
									class: "flex items-start gap-2.5 text-[13.5px] font-semibold text-ink-800"
								}, [createVNode("span", { class: "mt-[3px] grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-clay-500/12 text-clay-600" }, [createVNode(_component_CheckDot, { class: "h-3 w-3" })]), createTextVNode(" " + toDisplayString(p), 1)]);
							}), 128))])
						];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div></div></section>`);
		};
	}
});
//#endregion
//#region app/components/Areas.vue
var _sfc_setup$11 = Areas_vue_vue_type_script_setup_true_lang_default.setup;
Areas_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Areas.vue");
	return _sfc_setup$11 ? _sfc_setup$11(props, ctx) : void 0;
};
var Areas_default = Object.assign(Areas_vue_vue_type_script_setup_true_lang_default, { __name: "Areas" });
//#endregion
//#region app/components/Maps.vue?vue&type=script&setup=true&lang.ts
var Maps_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Maps",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Reveal = Reveal_default;
			const _component_Kicker = Kicker_default;
			const _component_SectionTitle = SectionTitle_default;
			const _component_ArrowUpRight = ArrowUpRight_default;
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "maps",
				class: "relative border-t border-sand-200 bg-sand-100/60"
			}, _attrs))}><div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"><div class="grid gap-8 lg:grid-cols-12 lg:items-end"><div class="lg:col-span-7">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_Kicker, { tone: "gold" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).maps.kicker)}`);
								else return [createTextVNode(toDisplayString(unref(t).maps.kicker), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_SectionTitle, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).maps.title)}`);
								else return [createTextVNode(toDisplayString(unref(t).maps.title), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_Kicker, { tone: "gold" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).maps.kicker), 1)]),
						_: 1
					}), createVNode(_component_SectionTitle, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).maps.title), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="lg:col-span-5">`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 120 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto"${_scopeId}>${ssrInterpolate(unref(t).maps.intro)}</p>`);
					else return [createVNode("p", { class: "max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto" }, toDisplayString(unref(t).maps.intro), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div class="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"><!--[-->`);
			ssrRenderList(unref(t).maps.items, (m, i) => {
				_push(ssrRenderComponent(_component_Reveal, {
					key: m.title,
					delay: i % 3 * 90
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<a${ssrRenderAttr("href", unref(LINKS).spatialnode)} target="_blank" rel="noreferrer" class="group block overflow-hidden rounded-[1.8rem] border border-sand-300/70 bg-sand-50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink-900/12"${_scopeId}><div class="relative overflow-hidden"${_scopeId}><img${ssrRenderAttr("src", m.img)}${ssrRenderAttr("alt", m.title)} loading="lazy" class="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"${_scopeId}><span class="absolute top-3.5 right-3.5 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-ink-900/80 text-sand-50 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100"${_scopeId}>`);
							_push(ssrRenderComponent(_component_ArrowUpRight, null, null, _parent, _scopeId));
							_push(`</span><span class="absolute bottom-3.5 left-3.5 rounded-full bg-sand-50/90 px-3.5 py-1.5 text-[10.5px] font-extrabold tracking-[0.14em] text-ink-800 uppercase shadow backdrop-blur"${_scopeId}>${ssrInterpolate(m.tag)}</span></div><div class="flex items-center justify-between gap-3 px-6 py-5"${_scopeId}><h3 class="font-display text-lg leading-snug font-semibold text-ink-900 transition-colors group-hover:text-clay-600"${_scopeId}>${ssrInterpolate(m.title)}</h3><span aria-hidden="true" class="h-px w-8 shrink-0 bg-sand-300 transition-all duration-500 group-hover:w-14 group-hover:bg-clay-500"${_scopeId}></span></div></a>`);
						} else return [createVNode("a", {
							href: unref(LINKS).spatialnode,
							target: "_blank",
							rel: "noreferrer",
							class: "group block overflow-hidden rounded-[1.8rem] border border-sand-300/70 bg-sand-50 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-ink-900/12"
						}, [createVNode("div", { class: "relative overflow-hidden" }, [
							createVNode("img", {
								src: m.img,
								alt: m.title,
								loading: "lazy",
								class: "aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
							}, null, 8, ["src", "alt"]),
							createVNode("span", { class: "absolute top-3.5 right-3.5 grid h-9 w-9 translate-y-1 place-items-center rounded-full bg-ink-900/80 text-sand-50 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100" }, [createVNode(_component_ArrowUpRight)]),
							createVNode("span", { class: "absolute bottom-3.5 left-3.5 rounded-full bg-sand-50/90 px-3.5 py-1.5 text-[10.5px] font-extrabold tracking-[0.14em] text-ink-800 uppercase shadow backdrop-blur" }, toDisplayString(m.tag), 1)
						]), createVNode("div", { class: "flex items-center justify-between gap-3 px-6 py-5" }, [createVNode("h3", { class: "font-display text-lg leading-snug font-semibold text-ink-900 transition-colors group-hover:text-clay-600" }, toDisplayString(m.title), 1), createVNode("span", {
							"aria-hidden": "true",
							class: "h-px w-8 shrink-0 bg-sand-300 transition-all duration-500 group-hover:w-14 group-hover:bg-clay-500"
						})])], 8, ["href"])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></div>`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 150 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="mt-12 flex justify-center"${_scopeId}><a${ssrRenderAttr("href", unref(LINKS).spatialnode)} target="_blank" rel="noreferrer" class="group inline-flex items-center gap-2.5 rounded-full border-2 border-ink-800/20 px-7 py-3.5 text-sm font-bold text-ink-900 transition-all duration-300 hover:border-clay-500 hover:bg-clay-500 hover:text-sand-50"${_scopeId}>${ssrInterpolate(unref(t).maps.open)} `);
						_push(ssrRenderComponent(_component_ArrowUpRight, { class: "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" }, null, _parent, _scopeId));
						_push(`</a></div>`);
					} else return [createVNode("div", { class: "mt-12 flex justify-center" }, [createVNode("a", {
						href: unref(LINKS).spatialnode,
						target: "_blank",
						rel: "noreferrer",
						class: "group inline-flex items-center gap-2.5 rounded-full border-2 border-ink-800/20 px-7 py-3.5 text-sm font-bold text-ink-900 transition-all duration-300 hover:border-clay-500 hover:bg-clay-500 hover:text-sand-50"
					}, [createTextVNode(toDisplayString(unref(t).maps.open) + " ", 1), createVNode(_component_ArrowUpRight, { class: "transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" })], 8, ["href"])])];
				}),
				_: 1
			}, _parent));
			_push(`</div></section>`);
		};
	}
});
//#endregion
//#region app/components/Maps.vue
var _sfc_setup$10 = Maps_vue_vue_type_script_setup_true_lang_default.setup;
Maps_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Maps.vue");
	return _sfc_setup$10 ? _sfc_setup$10(props, ctx) : void 0;
};
var Maps_default = Object.assign(Maps_vue_vue_type_script_setup_true_lang_default, { __name: "Maps" });
//#endregion
//#region app/components/PinIcon.vue?vue&type=script&setup=true&lang.ts
var PinIcon_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "PinIcon",
	__ssrInlineRender: true,
	setup(__props) {
		const attrs = useAttrs();
		const cls = computed(() => cn("h-4 w-4", typeof attrs.class === "string" ? attrs.class : ""));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "2",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true",
				class: cls.value
			}, _attrs))}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path><circle cx="12" cy="10" r="3"></circle></svg>`);
		};
	}
});
//#endregion
//#region app/components/PinIcon.vue
var _sfc_setup$9 = PinIcon_vue_vue_type_script_setup_true_lang_default.setup;
PinIcon_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/PinIcon.vue");
	return _sfc_setup$9 ? _sfc_setup$9(props, ctx) : void 0;
};
var PinIcon_default = Object.assign(PinIcon_vue_vue_type_script_setup_true_lang_default, { __name: "PinIcon" });
//#endregion
//#region \0virtual:public?%2Fimages%2Foutcrop.jpg
var _virtual_public__2Fimages_2Foutcrop_default = publicAssetsURL("/images/outcrop.jpg");
//#endregion
//#region app/components/Journey.vue?vue&type=script&setup=true&lang.ts
var Journey_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Journey",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Reveal = Reveal_default;
			const _component_Kicker = Kicker_default;
			const _component_SectionTitle = SectionTitle_default;
			const _component_PinIcon = PinIcon_default;
			const _component_CheckDot = CheckDot_default;
			const _component_ArrowUpRight = ArrowUpRight_default;
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "journey",
				class: "relative overflow-hidden bg-sand-50"
			}, _attrs))}><div aria-hidden="true" class="pointer-events-none absolute top-24 -right-40 h-[420px] w-[420px] rounded-full bg-clay-200/30 blur-[110px]"></div><div class="relative mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"><div class="grid gap-8 lg:grid-cols-12 lg:items-end"><div class="lg:col-span-7">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_Kicker, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).journey.kicker)}`);
								else return [createTextVNode(toDisplayString(unref(t).journey.kicker), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_SectionTitle, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).journey.title)}`);
								else return [createTextVNode(toDisplayString(unref(t).journey.title), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_Kicker, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).journey.kicker), 1)]),
						_: 1
					}), createVNode(_component_SectionTitle, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).journey.title), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="lg:col-span-5">`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 120 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto"${_scopeId}>${ssrInterpolate(unref(t).journey.intro)}</p>`);
					else return [createVNode("p", { class: "max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto" }, toDisplayString(unref(t).journey.intro), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><div class="mt-16 grid gap-14 lg:grid-cols-12"><ol class="relative space-y-10 lg:col-span-7"><span aria-hidden="true" class="absolute top-2 bottom-2 left-[22px] w-px bg-gradient-to-b from-clay-500 via-sand-300 to-transparent"></span><!--[-->`);
			ssrRenderList(unref(t).journey.steps, (step, i) => {
				_push(ssrRenderComponent(_component_Reveal, {
					key: step.period,
					as: "li",
					delay: i * 100,
					class: "relative pl-16"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<span class="absolute top-1 left-0 grid h-11 w-11 place-items-center rounded-full border-2 border-clay-500 bg-sand-50 text-lg shadow-md shadow-clay-500/20"${_scopeId}>${ssrInterpolate(step.flag)}</span><article class="rounded-[1.8rem] border border-sand-300/80 bg-sand-50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/8 sm:p-8"${_scopeId}><div class="flex flex-wrap items-center gap-3"${_scopeId}><span class="rounded-full bg-ink-800 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.16em] text-sand-50 uppercase"${_scopeId}>${ssrInterpolate(step.period)}</span></div><h3 class="mt-4 font-display text-2xl font-semibold tracking-tight text-ink-900"${_scopeId}>${ssrInterpolate(step.role)}</h3><p class="mt-1 text-[14px] font-bold text-clay-600"${_scopeId}>${ssrInterpolate(step.org)}</p><p class="mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-500"${_scopeId}>`);
							_push(ssrRenderComponent(_component_PinIcon, { class: "h-3.5 w-3.5 text-clay-500" }, null, _parent, _scopeId));
							_push(` ${ssrInterpolate(step.place)}</p>`);
							if (step.highlights.length > 0) {
								_push(`<div class="mt-5 space-y-3"${_scopeId}><!--[-->`);
								ssrRenderList(step.highlights, (h) => {
									_push(`<div class="flex gap-3.5 rounded-2xl bg-sand-100/90 p-4 ring-1 ring-sand-300/70 transition-colors duration-300 hover:ring-clay-400/60"${_scopeId}><span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-clay-500/10 text-lg"${_scopeId}>${ssrInterpolate(h.icon)}</span><div class="min-w-0"${_scopeId}><h4 class="text-[14.5px] leading-snug font-bold text-ink-900"${_scopeId}>${ssrInterpolate(h.title)}</h4><p class="mt-1 text-[12.5px] leading-relaxed text-ink-600"${_scopeId}>${ssrInterpolate(h.copy)}</p></div></div>`);
								});
								_push(`<!--]--></div>`);
							} else _push(`<!---->`);
							_push(`<ul class="mt-5 grid gap-x-6 gap-y-2.5 border-t border-dashed border-sand-300 pt-5 sm:grid-cols-2"${_scopeId}><!--[-->`);
							ssrRenderList(step.points, (p) => {
								_push(`<li class="flex items-start gap-2.5 text-[13.5px] leading-snug font-semibold text-ink-800"${_scopeId}><span class="mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-moss-500/15 text-moss-600"${_scopeId}>`);
								_push(ssrRenderComponent(_component_CheckDot, { class: "h-3 w-3" }, null, _parent, _scopeId));
								_push(`</span> ${ssrInterpolate(p)}</li>`);
							});
							_push(`<!--]--></ul></article>`);
						} else return [createVNode("span", { class: "absolute top-1 left-0 grid h-11 w-11 place-items-center rounded-full border-2 border-clay-500 bg-sand-50 text-lg shadow-md shadow-clay-500/20" }, toDisplayString(step.flag), 1), createVNode("article", { class: "rounded-[1.8rem] border border-sand-300/80 bg-sand-50 p-7 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-ink-900/8 sm:p-8" }, [
							createVNode("div", { class: "flex flex-wrap items-center gap-3" }, [createVNode("span", { class: "rounded-full bg-ink-800 px-4 py-1.5 text-[11px] font-extrabold tracking-[0.16em] text-sand-50 uppercase" }, toDisplayString(step.period), 1)]),
							createVNode("h3", { class: "mt-4 font-display text-2xl font-semibold tracking-tight text-ink-900" }, toDisplayString(step.role), 1),
							createVNode("p", { class: "mt-1 text-[14px] font-bold text-clay-600" }, toDisplayString(step.org), 1),
							createVNode("p", { class: "mt-1.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink-500" }, [createVNode(_component_PinIcon, { class: "h-3.5 w-3.5 text-clay-500" }), createTextVNode(" " + toDisplayString(step.place), 1)]),
							step.highlights.length > 0 ? (openBlock(), createBlock("div", {
								key: 0,
								class: "mt-5 space-y-3"
							}, [(openBlock(true), createBlock(Fragment, null, renderList(step.highlights, (h) => {
								return openBlock(), createBlock("div", {
									key: h.title,
									class: "flex gap-3.5 rounded-2xl bg-sand-100/90 p-4 ring-1 ring-sand-300/70 transition-colors duration-300 hover:ring-clay-400/60"
								}, [createVNode("span", { class: "grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-clay-500/10 text-lg" }, toDisplayString(h.icon), 1), createVNode("div", { class: "min-w-0" }, [createVNode("h4", { class: "text-[14.5px] leading-snug font-bold text-ink-900" }, toDisplayString(h.title), 1), createVNode("p", { class: "mt-1 text-[12.5px] leading-relaxed text-ink-600" }, toDisplayString(h.copy), 1)])]);
							}), 128))])) : createCommentVNode("", true),
							createVNode("ul", { class: "mt-5 grid gap-x-6 gap-y-2.5 border-t border-dashed border-sand-300 pt-5 sm:grid-cols-2" }, [(openBlock(true), createBlock(Fragment, null, renderList(step.points, (p) => {
								return openBlock(), createBlock("li", {
									key: p,
									class: "flex items-start gap-2.5 text-[13.5px] leading-snug font-semibold text-ink-800"
								}, [createVNode("span", { class: "mt-0.5 grid h-4.5 w-4.5 shrink-0 place-items-center rounded-full bg-moss-500/15 text-moss-600" }, [createVNode(_component_CheckDot, { class: "h-3 w-3" })]), createTextVNode(" " + toDisplayString(p), 1)]);
							}), 128))])
						])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></ol><div class="lg:col-span-5"><div class="lg:sticky lg:top-28">`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 140 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<figure class="relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-900/15"${_scopeId}><img${ssrRenderAttr("src", _virtual_public__2Fimages_2Foutcrop_default)}${ssrRenderAttr("alt", unref(t).journey.imageCaption)} loading="lazy" class="aspect-[4/3.4] w-full object-cover"${_scopeId}><figcaption class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent px-6 pt-16 pb-5 text-[13px] font-semibold text-sand-100"${_scopeId}>${ssrInterpolate(unref(t).journey.imageCaption)}</figcaption></figure>`);
					else return [createVNode("figure", { class: "relative overflow-hidden rounded-[2rem] shadow-2xl shadow-ink-900/15" }, [createVNode("img", {
						src: _virtual_public__2Fimages_2Foutcrop_default,
						alt: unref(t).journey.imageCaption,
						loading: "lazy",
						class: "aspect-[4/3.4] w-full object-cover"
					}, null, 8, ["alt"]), createVNode("figcaption", { class: "absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink-950/85 to-transparent px-6 pt-16 pb-5 text-[13px] font-semibold text-sand-100" }, toDisplayString(unref(t).journey.imageCaption), 1)])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 220 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<blockquote class="mt-6 rounded-[1.8rem] border border-gold-400/40 bg-gold-300/15 p-7"${_scopeId}><p class="font-display text-xl leading-relaxed font-medium text-ink-900 italic"${_scopeId}> “${ssrInterpolate(unref(t).contact.final.title)}” </p><footer class="mt-3 text-[12.5px] font-bold tracking-wide text-ink-500"${_scopeId}> Miriela Ulloa Santana — ${ssrInterpolate(unref(t).footer.tagline)}</footer></blockquote>`);
					else return [createVNode("blockquote", { class: "mt-6 rounded-[1.8rem] border border-gold-400/40 bg-gold-300/15 p-7" }, [createVNode("p", { class: "font-display text-xl leading-relaxed font-medium text-ink-900 italic" }, " “" + toDisplayString(unref(t).contact.final.title) + "” ", 1), createVNode("footer", { class: "mt-3 text-[12.5px] font-bold tracking-wide text-ink-500" }, " Miriela Ulloa Santana — " + toDisplayString(unref(t).footer.tagline), 1)])];
				}),
				_: 1
			}, _parent));
			_push(`</div></div></div><div id="publications" class="mt-24 scroll-mt-28 border-t border-sand-200 pt-16"><div class="grid gap-8 lg:grid-cols-12 lg:items-end"><div class="lg:col-span-7">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_Kicker, { tone: "gold" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).journey.pubsKicker)}`);
								else return [createTextVNode(toDisplayString(unref(t).journey.pubsKicker), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_SectionTitle, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).journey.pubsTitle)}`);
								else return [createTextVNode(toDisplayString(unref(t).journey.pubsTitle), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_Kicker, { tone: "gold" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).journey.pubsKicker), 1)]),
						_: 1
					}), createVNode(_component_SectionTitle, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).journey.pubsTitle), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="lg:col-span-5">`);
			_push(ssrRenderComponent(_component_Reveal, { delay: 120 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto"${_scopeId}>${ssrInterpolate(unref(t).journey.pubsIntro)}</p>`);
					else return [createVNode("p", { class: "max-w-md text-[16px] leading-relaxed text-ink-600 lg:ml-auto" }, toDisplayString(unref(t).journey.pubsIntro), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div></div><ol class="mt-10 divide-y divide-sand-300/80 border-y border-sand-300/80"><!--[-->`);
			ssrRenderList(unref(t).journey.pubs, (pub, i) => {
				_push(ssrRenderComponent(_component_Reveal, {
					key: `${pub.url}-${i}`,
					as: "li",
					delay: i * 60
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) {
							_push(`<a${ssrRenderAttr("href", pub.url)} target="_blank" rel="noreferrer" class="group grid items-center gap-4 py-6 transition-all duration-300 sm:grid-cols-[auto_1fr_auto] sm:gap-7 sm:px-3"${_scopeId}><span class="hidden font-display text-2xl font-light text-sand-400 transition-colors group-hover:text-clay-500 sm:block"${_scopeId}>${ssrInterpolate(String(i + 1).padStart(2, "0"))}</span><span${_scopeId}><span class="block font-display text-[16.5px] leading-snug font-semibold text-ink-900 transition-colors group-hover:text-clay-600 sm:text-lg"${_scopeId}>${ssrInterpolate(pub.title)}</span><span class="mt-1.5 block text-[12.5px] font-extrabold tracking-[0.12em] text-ink-500 uppercase"${_scopeId}>${ssrInterpolate(pub.venue)}</span></span><span class="grid h-11 w-11 place-items-center justify-self-start rounded-full border border-sand-300 text-ink-500 transition-all duration-300 group-hover:border-clay-500 group-hover:bg-clay-500 group-hover:text-sand-50 sm:justify-self-end"${_scopeId}>`);
							_push(ssrRenderComponent(_component_ArrowUpRight, null, null, _parent, _scopeId));
							_push(`</span></a>`);
						} else return [createVNode("a", {
							href: pub.url,
							target: "_blank",
							rel: "noreferrer",
							class: "group grid items-center gap-4 py-6 transition-all duration-300 sm:grid-cols-[auto_1fr_auto] sm:gap-7 sm:px-3"
						}, [
							createVNode("span", { class: "hidden font-display text-2xl font-light text-sand-400 transition-colors group-hover:text-clay-500 sm:block" }, toDisplayString(String(i + 1).padStart(2, "0")), 1),
							createVNode("span", null, [createVNode("span", { class: "block font-display text-[16.5px] leading-snug font-semibold text-ink-900 transition-colors group-hover:text-clay-600 sm:text-lg" }, toDisplayString(pub.title), 1), createVNode("span", { class: "mt-1.5 block text-[12.5px] font-extrabold tracking-[0.12em] text-ink-500 uppercase" }, toDisplayString(pub.venue), 1)]),
							createVNode("span", { class: "grid h-11 w-11 place-items-center justify-self-start rounded-full border border-sand-300 text-ink-500 transition-all duration-300 group-hover:border-clay-500 group-hover:bg-clay-500 group-hover:text-sand-50 sm:justify-self-end" }, [createVNode(_component_ArrowUpRight)])
						], 8, ["href"])];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></ol></div></div></section>`);
		};
	}
});
//#endregion
//#region app/components/Journey.vue
var _sfc_setup$8 = Journey_vue_vue_type_script_setup_true_lang_default.setup;
Journey_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Journey.vue");
	return _sfc_setup$8 ? _sfc_setup$8(props, ctx) : void 0;
};
var Journey_default = Object.assign(Journey_vue_vue_type_script_setup_true_lang_default, { __name: "Journey" });
//#endregion
//#region app/components/Tools.vue?vue&type=script&setup=true&lang.ts
var Tools_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Tools",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Reveal = Reveal_default;
			const _component_Kicker = Kicker_default;
			const _component_SectionTitle = SectionTitle_default;
			_push(`<section${ssrRenderAttrs(mergeProps({ class: "relative bg-sand-100/70" }, _attrs))}><div class="overflow-hidden border-y border-ink-900/10 bg-ink-900 py-4"><div class="flex w-max animate-marquee items-center gap-8 whitespace-nowrap will-change-transform"><!--[-->`);
			ssrRenderList([0, 1], (copy) => {
				_push(`<div class="flex items-center gap-8"${ssrRenderAttr("aria-hidden", copy === 1 ? "true" : void 0)}><span class="text-[12px] font-extrabold tracking-[0.3em] text-sand-50 uppercase">${ssrInterpolate(unref(t).tools.stripLabel)}</span><!--[-->`);
				ssrRenderList(unref(t).tools.stripItems, (item, i) => {
					_push(`<span class="flex items-center gap-8"><span class="text-[12px] font-bold tracking-[0.2em] text-sand-300/80 uppercase">${ssrInterpolate(item)}</span><span class="text-clay-400">◆</span></span>`);
				});
				_push(`<!--]--></div>`);
			});
			_push(`<!--]--></div></div><div class="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:py-32"><div class="grid gap-10 lg:grid-cols-12 lg:gap-14"><div class="lg:col-span-5">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_Kicker, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).tools.kicker)}`);
								else return [createTextVNode(toDisplayString(unref(t).tools.kicker), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(ssrRenderComponent(_component_SectionTitle, null, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).tools.title)}`);
								else return [createTextVNode(toDisplayString(unref(t).tools.title), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
					} else return [createVNode(_component_Kicker, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).tools.kicker), 1)]),
						_: 1
					}), createVNode(_component_SectionTitle, null, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).tools.title), 1)]),
						_: 1
					})];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 120 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="mt-6 max-w-md text-[17px] leading-relaxed text-ink-600"${_scopeId}>${ssrInterpolate(unref(t).tools.intro)}</p>`);
					else return [createVNode("p", { class: "mt-6 max-w-md text-[17px] leading-relaxed text-ink-600" }, toDisplayString(unref(t).tools.intro), 1)];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="lg:col-span-7"><ul class="grid gap-4 sm:grid-cols-2"><!--[-->`);
			ssrRenderList(unref(t).tools.items, (item, i) => {
				_push(ssrRenderComponent(_component_Reveal, {
					key: item.name,
					as: "li",
					delay: i * 70,
					class: "group rounded-3xl border border-sand-300/70 bg-sand-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/60 hover:shadow-xl hover:shadow-ink-900/8"
				}, {
					default: withCtx((_, _push, _parent, _scopeId) => {
						if (_push) _push(`<div class="mb-4 flex items-center justify-between"${_scopeId}><span class="font-display text-lg font-semibold text-ink-900"${_scopeId}>${ssrInterpolate(item.name)}</span><span class="grid h-9 w-9 place-items-center rounded-full bg-clay-500/10 font-display text-sm font-semibold text-clay-600 transition-colors group-hover:bg-clay-500 group-hover:text-sand-50"${_scopeId}>${ssrInterpolate(String(i + 1).padStart(2, "0"))}</span></div><p class="text-sm leading-relaxed text-ink-600"${_scopeId}>${ssrInterpolate(item.copy)}</p>`);
						else return [createVNode("div", { class: "mb-4 flex items-center justify-between" }, [createVNode("span", { class: "font-display text-lg font-semibold text-ink-900" }, toDisplayString(item.name), 1), createVNode("span", { class: "grid h-9 w-9 place-items-center rounded-full bg-clay-500/10 font-display text-sm font-semibold text-clay-600 transition-colors group-hover:bg-clay-500 group-hover:text-sand-50" }, toDisplayString(String(i + 1).padStart(2, "0")), 1)]), createVNode("p", { class: "text-sm leading-relaxed text-ink-600" }, toDisplayString(item.copy), 1)];
					}),
					_: 2
				}, _parent));
			});
			_push(`<!--]--></ul></div></div></div></section>`);
		};
	}
});
//#endregion
//#region app/components/Tools.vue
var _sfc_setup$7 = Tools_vue_vue_type_script_setup_true_lang_default.setup;
Tools_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Tools.vue");
	return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
var Tools_default = Object.assign(Tools_vue_vue_type_script_setup_true_lang_default, { __name: "Tools" });
//#endregion
//#region app/components/WhatsAppIcon.vue?vue&type=script&setup=true&lang.ts
var WhatsAppIcon_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "WhatsAppIcon",
	__ssrInlineRender: true,
	setup(__props) {
		const attrs = useAttrs();
		const cls = computed(() => cn("h-4 w-4", typeof attrs.class === "string" ? attrs.class : ""));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 24 24",
				fill: "currentColor",
				"aria-hidden": "true",
				class: cls.value
			}, _attrs))}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"></path></svg>`);
		};
	}
});
//#endregion
//#region app/components/WhatsAppIcon.vue
var _sfc_setup$6 = WhatsAppIcon_vue_vue_type_script_setup_true_lang_default.setup;
WhatsAppIcon_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/WhatsAppIcon.vue");
	return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
var WhatsAppIcon_default = Object.assign(WhatsAppIcon_vue_vue_type_script_setup_true_lang_default, { __name: "WhatsAppIcon" });
//#endregion
//#region app/components/SpatialNodeIcon.vue?vue&type=script&setup=true&lang.ts
var SpatialNodeIcon_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SpatialNodeIcon",
	__ssrInlineRender: true,
	setup(__props) {
		const attrs = useAttrs();
		const cls = computed(() => cn("h-4 w-4", typeof attrs.class === "string" ? attrs.class : ""));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "1.8",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true",
				class: cls.value
			}, _attrs))}><path d="M9 20 3 17V7l6 3V4l12-2v13l-9 4v-9l9-4"></path></svg>`);
		};
	}
});
//#endregion
//#region app/components/SpatialNodeIcon.vue
var _sfc_setup$5 = SpatialNodeIcon_vue_vue_type_script_setup_true_lang_default.setup;
SpatialNodeIcon_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/SpatialNodeIcon.vue");
	return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
var SpatialNodeIcon_default = Object.assign(SpatialNodeIcon_vue_vue_type_script_setup_true_lang_default, { __name: "SpatialNodeIcon" });
//#endregion
//#region app/components/WebsiteIcon.vue?vue&type=script&setup=true&lang.ts
var WebsiteIcon_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "WebsiteIcon",
	__ssrInlineRender: true,
	setup(__props) {
		const attrs = useAttrs();
		const cls = computed(() => cn("h-4 w-4", typeof attrs.class === "string" ? attrs.class : ""));
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<svg${ssrRenderAttrs(mergeProps({
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				"stroke-width": "1.8",
				"stroke-linecap": "round",
				"stroke-linejoin": "round",
				"aria-hidden": "true",
				class: cls.value
			}, _attrs))}><circle cx="12" cy="12" r="9"></circle><path d="M3 12h18M12 3c2.5 2.6 4 5.7 4 9s-1.5 6.4-4 9c-2.5-2.6-4-5.7-4-9s1.5-6.4 4-9Z"></path></svg>`);
		};
	}
});
//#endregion
//#region app/components/WebsiteIcon.vue
var _sfc_setup$4 = WebsiteIcon_vue_vue_type_script_setup_true_lang_default.setup;
WebsiteIcon_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/WebsiteIcon.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var WebsiteIcon_default = Object.assign(WebsiteIcon_vue_vue_type_script_setup_true_lang_default, { __name: "WebsiteIcon" });
//#endregion
//#region app/components/ContactForm.vue?vue&type=script&setup=true&lang.ts
var ContactForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ContactForm",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		const form = reactive({
			name: "",
			email: "",
			message: ""
		});
		const status = ref("idle");
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<div${ssrRenderAttrs(mergeProps({
				id: "contact-form",
				class: "relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] p-6 backdrop-blur sm:p-9 lg:p-10"
			}, _attrs))}><div aria-hidden="true" class="pointer-events-none absolute -top-24 -right-20 h-56 w-56 rounded-full bg-gold-400/10 blur-[80px]"></div><div class="relative"><div class="flex items-start gap-4"><span class="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-clay-500/15 text-2xl ring-1 ring-clay-400/40"> ✉️ </span><div><h3 class="font-display text-2xl leading-tight font-semibold text-sand-50 sm:text-[26px]">${ssrInterpolate(unref(t).contact.form.title)}</h3><p class="mt-2 max-w-2xl text-[13.5px] leading-relaxed text-sand-300/85">${ssrInterpolate(unref(t).contact.form.intro)}</p></div></div><form class="mt-8"><div class="grid gap-5 sm:grid-cols-2"><div class="flex flex-col gap-2"><label for="contact-name" class="text-[11px] font-extrabold tracking-[0.18em] text-sand-300 uppercase">${ssrInterpolate(unref(t).contact.form.name)}</label><input id="contact-name"${ssrRenderAttr("value", form.name)} type="text" name="name" autocomplete="name" required${ssrRenderAttr("placeholder", unref(t).contact.form.namePlaceholder)} class="w-full rounded-2xl border border-white/12 bg-ink-950/50 px-4 py-3 text-[15px] font-medium text-sand-50 placeholder:text-sand-400/50 transition-all outline-none focus:border-clay-400/70 focus:ring-2 focus:ring-clay-400/20"></div><div class="flex flex-col gap-2"><label for="contact-email" class="text-[11px] font-extrabold tracking-[0.18em] text-sand-300 uppercase">${ssrInterpolate(unref(t).contact.form.email)}</label><input id="contact-email"${ssrRenderAttr("value", form.email)} type="email" name="email" autocomplete="email" required${ssrRenderAttr("placeholder", unref(t).contact.form.emailPlaceholder)} class="w-full rounded-2xl border border-white/12 bg-ink-950/50 px-4 py-3 text-[15px] font-medium text-sand-50 placeholder:text-sand-400/50 transition-all outline-none focus:border-clay-400/70 focus:ring-2 focus:ring-clay-400/20"></div></div><div class="mt-5 flex flex-col gap-2"><label for="contact-message" class="text-[11px] font-extrabold tracking-[0.18em] text-sand-300 uppercase">${ssrInterpolate(unref(t).contact.form.message)}</label><textarea id="contact-message" name="message" required rows="5"${ssrRenderAttr("placeholder", unref(t).contact.form.messagePlaceholder)} class="w-full resize-y rounded-2xl border border-white/12 bg-ink-950/50 px-4 py-3 text-[15px] font-medium text-sand-50 placeholder:text-sand-400/50 transition-all outline-none focus:border-clay-400/70 focus:ring-2 focus:ring-clay-400/20">${ssrInterpolate(form.message)}</textarea></div><div class="mt-7 flex flex-wrap items-center gap-4"><button type="submit"${ssrIncludeBooleanAttr(status.value === "sending") ? " disabled" : ""} class="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-clay-600 px-8 py-3.5 text-sm font-bold text-sand-50 shadow-lg shadow-clay-600/25 transition-all duration-300 hover:bg-clay-500 hover:shadow-clay-500/30 disabled:cursor-not-allowed disabled:opacity-60">${ssrInterpolate(status.value === "sending" ? unref(t).contact.form.sending : unref(t).contact.form.send)}</button>`);
			if (status.value === "success") _push(`<p role="status" class="inline-flex items-center gap-2 rounded-full border border-moss-400/30 bg-moss-500/15 px-4 py-2 text-[13px] font-semibold text-moss-300">${ssrInterpolate(unref(t).contact.form.success)}</p>`);
			else if (status.value === "error") _push(`<p role="alert" class="inline-flex items-center gap-2 rounded-full border border-clay-400/40 bg-clay-500/15 px-4 py-2 text-[13px] font-semibold text-clay-300">${ssrInterpolate(unref(t).contact.form.error)}</p>`);
			else _push(`<!---->`);
			_push(`</div></form></div></div>`);
		};
	}
});
//#endregion
//#region app/components/ContactForm.vue
var _sfc_setup$3 = ContactForm_vue_vue_type_script_setup_true_lang_default.setup;
ContactForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/ContactForm.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var ContactForm_default = Object.assign(ContactForm_vue_vue_type_script_setup_true_lang_default, { __name: "ContactForm" });
//#endregion
//#region app/components/Contact.vue?vue&type=script&setup=true&lang.ts
var Contact_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "Contact",
	__ssrInlineRender: true,
	setup(__props) {
		const { t, lang } = useI18n();
		const year = (/* @__PURE__ */ new Date()).getFullYear();
		const waLink = computed(() => `${LINKS.whatsapp}?text=${encodeURIComponent(t.value.contact.waMessage)}`);
		const subs = {
			linkedin: {
				es: "Perfil profesional",
				en: "Professional profile",
				pt: "Perfil profissional"
			},
			spatialnode: {
				es: "Portafolio de mapas",
				en: "Map portfolio",
				pt: "Portfólio de mapas"
			},
			website: {
				es: "Sitio actual",
				en: "Current website",
				pt: "Site atual"
			}
		};
		function sub(key) {
			return subs[key][lang.value];
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_TopoBackground = TopoBackground_default;
			const _component_Reveal = Reveal_default;
			const _component_Kicker = Kicker_default;
			const _component_LanguageSwitch = LanguageSwitch_default;
			const _component_LinkedInIcon = LinkedInIcon_default;
			const _component_ArrowUpRight = ArrowUpRight_default;
			const _component_WhatsAppIcon = WhatsAppIcon_default;
			const _component_SpatialNodeIcon = SpatialNodeIcon_default;
			const _component_WebsiteIcon = WebsiteIcon_default;
			const _component_ContactForm = ContactForm_default;
			_push(`<section${ssrRenderAttrs(mergeProps({
				id: "contact",
				class: "grain relative scroll-mt-20 overflow-hidden rounded-t-[3rem] bg-ink-950 text-sand-100"
			}, _attrs))}>`);
			_push(ssrRenderComponent(_component_TopoBackground, {
				tone: "white",
				className: "opacity-[0.5]"
			}, null, _parent));
			_push(`<div aria-hidden="true" class="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-clay-500/15 blur-[130px]"></div><div class="relative mx-auto max-w-7xl px-5 pt-24 pb-10 sm:px-8 lg:pt-32"><div class="grid gap-14 lg:grid-cols-12 lg:gap-10"><div class="lg:col-span-6 xl:col-span-7">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(ssrRenderComponent(_component_Kicker, { tone: "light" }, {
							default: withCtx((_, _push, _parent, _scopeId) => {
								if (_push) _push(`${ssrInterpolate(unref(t).contact.kicker)}`);
								else return [createTextVNode(toDisplayString(unref(t).contact.kicker), 1)];
							}),
							_: 1
						}, _parent, _scopeId));
						_push(`<h2 class="font-display text-4xl leading-[1.04] font-medium tracking-tight text-sand-50 text-balance sm:text-6xl"${_scopeId}>${ssrInterpolate(unref(t).contact.title)}</h2>`);
					} else return [createVNode(_component_Kicker, { tone: "light" }, {
						default: withCtx(() => [createTextVNode(toDisplayString(unref(t).contact.kicker), 1)]),
						_: 1
					}), createVNode("h2", { class: "font-display text-4xl leading-[1.04] font-medium tracking-tight text-sand-50 text-balance sm:text-6xl" }, toDisplayString(unref(t).contact.title), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 130 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<p class="mt-7 max-w-xl text-[17px] leading-relaxed text-sand-200/90"${_scopeId}>${ssrInterpolate(unref(t).contact.lead)}</p>`);
					else return [createVNode("p", { class: "mt-7 max-w-xl text-[17px] leading-relaxed text-sand-200/90" }, toDisplayString(unref(t).contact.lead), 1)];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 210 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) _push(`<div class="mt-8 flex flex-wrap items-center gap-4"${_scopeId}><span class="inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-5 py-2.5 text-[12px] font-extrabold tracking-[0.2em] text-gold-300 uppercase"${_scopeId}>${ssrInterpolate(unref(t).contact.langs)}</span><span class="text-[13px] font-semibold text-sand-300/80"${_scopeId}>⏱ ${ssrInterpolate(unref(t).contact.emailHint)}</span></div>`);
					else return [createVNode("div", { class: "mt-8 flex flex-wrap items-center gap-4" }, [createVNode("span", { class: "inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-white/5 px-5 py-2.5 text-[12px] font-extrabold tracking-[0.2em] text-gold-300 uppercase" }, toDisplayString(unref(t).contact.langs), 1), createVNode("span", { class: "text-[13px] font-semibold text-sand-300/80" }, "⏱ " + toDisplayString(unref(t).contact.emailHint), 1)])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 280 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="mt-10 hidden lg:block"${_scopeId}>`);
						_push(ssrRenderComponent(_component_LanguageSwitch, { dark: "" }, null, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { class: "mt-10 hidden lg:block" }, [createVNode(_component_LanguageSwitch, { dark: "" })])];
				}),
				_: 1
			}, _parent));
			_push(`</div><div class="flex flex-col gap-4 lg:col-span-6 xl:col-span-5">`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<a${ssrRenderAttr("href", unref(LINKS).linkedin)} target="_blank" rel="noreferrer" class="group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"${_scopeId}><span class="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-clay-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110"${_scopeId}>`);
						_push(ssrRenderComponent(_component_LinkedInIcon, { class: "h-6 w-6" }, null, _parent, _scopeId));
						_push(`</span><span class="min-w-0 flex-1"${_scopeId}><span class="block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]"${_scopeId}>LinkedIn</span><span class="block text-[13px] font-semibold text-sand-300/80"${_scopeId}>${ssrInterpolate(sub("linkedin"))}</span></span><span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50"${_scopeId}>`);
						_push(ssrRenderComponent(_component_ArrowUpRight, null, null, _parent, _scopeId));
						_push(`</span></a>`);
					} else return [createVNode("a", {
						href: unref(LINKS).linkedin,
						target: "_blank",
						rel: "noreferrer",
						class: "group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"
					}, [
						createVNode("span", { class: "grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-clay-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110" }, [createVNode(_component_LinkedInIcon, { class: "h-6 w-6" })]),
						createVNode("span", { class: "min-w-0 flex-1" }, [createVNode("span", { class: "block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]" }, "LinkedIn"), createVNode("span", { class: "block text-[13px] font-semibold text-sand-300/80" }, toDisplayString(sub("linkedin")), 1)]),
						createVNode("span", { class: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50" }, [createVNode(_component_ArrowUpRight)])
					], 8, ["href"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 100 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<a${ssrRenderAttr("href", waLink.value)} target="_blank" rel="noreferrer" class="group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"${_scopeId}><span class="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-[#25d366] text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110"${_scopeId}>`);
						_push(ssrRenderComponent(_component_WhatsAppIcon, { class: "h-6 w-6" }, null, _parent, _scopeId));
						_push(`</span><span class="min-w-0 flex-1"${_scopeId}><span class="block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]"${_scopeId}>WhatsApp</span><span class="block text-[13px] font-semibold text-sand-300/80"${_scopeId}>${ssrInterpolate(unref(LINKS).whatsappDisplay)}</span></span><span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50"${_scopeId}>`);
						_push(ssrRenderComponent(_component_ArrowUpRight, null, null, _parent, _scopeId));
						_push(`</span></a>`);
					} else return [createVNode("a", {
						href: waLink.value,
						target: "_blank",
						rel: "noreferrer",
						class: "group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"
					}, [
						createVNode("span", { class: "grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-[#25d366] text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110" }, [createVNode(_component_WhatsAppIcon, { class: "h-6 w-6" })]),
						createVNode("span", { class: "min-w-0 flex-1" }, [createVNode("span", { class: "block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]" }, "WhatsApp"), createVNode("span", { class: "block text-[13px] font-semibold text-sand-300/80" }, toDisplayString(unref(LINKS).whatsappDisplay), 1)]),
						createVNode("span", { class: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50" }, [createVNode(_component_ArrowUpRight)])
					], 8, ["href"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 200 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<a${ssrRenderAttr("href", unref(LINKS).spatialnode)} target="_blank" rel="noreferrer" class="group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"${_scopeId}><span class="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-gold-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110"${_scopeId}>`);
						_push(ssrRenderComponent(_component_SpatialNodeIcon, { class: "h-6 w-6" }, null, _parent, _scopeId));
						_push(`</span><span class="min-w-0 flex-1"${_scopeId}><span class="block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]"${_scopeId}>SpatialNode</span><span class="block text-[13px] font-semibold text-sand-300/80"${_scopeId}>${ssrInterpolate(sub("spatialnode"))}</span></span><span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50"${_scopeId}>`);
						_push(ssrRenderComponent(_component_ArrowUpRight, null, null, _parent, _scopeId));
						_push(`</span></a>`);
					} else return [createVNode("a", {
						href: unref(LINKS).spatialnode,
						target: "_blank",
						rel: "noreferrer",
						class: "group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"
					}, [
						createVNode("span", { class: "grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-gold-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110" }, [createVNode(_component_SpatialNodeIcon, { class: "h-6 w-6" })]),
						createVNode("span", { class: "min-w-0 flex-1" }, [createVNode("span", { class: "block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]" }, "SpatialNode"), createVNode("span", { class: "block text-[13px] font-semibold text-sand-300/80" }, toDisplayString(sub("spatialnode")), 1)]),
						createVNode("span", { class: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50" }, [createVNode(_component_ArrowUpRight)])
					], 8, ["href"])];
				}),
				_: 1
			}, _parent));
			_push(ssrRenderComponent(_component_Reveal, { delay: 300 }, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<a${ssrRenderAttr("href", unref(LINKS).website)} target="_blank" rel="noreferrer" class="group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"${_scopeId}><span class="grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-moss-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110"${_scopeId}>`);
						_push(ssrRenderComponent(_component_WebsiteIcon, { class: "h-6 w-6" }, null, _parent, _scopeId));
						_push(`</span><span class="min-w-0 flex-1"${_scopeId}><span class="block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]"${_scopeId}>${ssrInterpolate(unref(t).contact.siteBtn)}</span><span class="block text-[13px] font-semibold text-sand-300/80"${_scopeId}>${ssrInterpolate(sub("website"))}</span></span><span class="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50"${_scopeId}>`);
						_push(ssrRenderComponent(_component_ArrowUpRight, null, null, _parent, _scopeId));
						_push(`</span></a>`);
					} else return [createVNode("a", {
						href: unref(LINKS).website,
						target: "_blank",
						rel: "noreferrer",
						class: "group flex items-center gap-5 rounded-[1.6rem] border border-white/10 bg-white/[0.045] p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-clay-400/50 hover:bg-white/[0.09] sm:p-6"
					}, [
						createVNode("span", { class: "grid h-13 w-13 shrink-0 place-items-center rounded-2xl bg-moss-500 text-sand-50 shadow-lg transition-transform duration-300 group-hover:scale-110" }, [createVNode(_component_WebsiteIcon, { class: "h-6 w-6" })]),
						createVNode("span", { class: "min-w-0 flex-1" }, [createVNode("span", { class: "block truncate font-display text-xl font-semibold text-sand-50 sm:text-[22px]" }, toDisplayString(unref(t).contact.siteBtn), 1), createVNode("span", { class: "block text-[13px] font-semibold text-sand-300/80" }, toDisplayString(sub("website")), 1)]),
						createVNode("span", { class: "grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-sand-200 transition-all duration-300 group-hover:border-clay-400 group-hover:bg-clay-500 group-hover:text-sand-50" }, [createVNode(_component_ArrowUpRight)])
					], 8, ["href"])];
				}),
				_: 1
			}, _parent));
			_push(`</div></div>`);
			_push(ssrRenderComponent(_component_Reveal, null, {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) {
						_push(`<div class="mt-16 border-t border-white/10 pt-12 lg:pt-14"${_scopeId}>`);
						_push(ssrRenderComponent(_component_ContactForm, null, null, _parent, _scopeId));
						_push(`</div>`);
					} else return [createVNode("div", { class: "mt-16 border-t border-white/10 pt-12 lg:pt-14" }, [createVNode(_component_ContactForm)])];
				}),
				_: 1
			}, _parent));
			_push(`<footer class="mt-20 border-t border-white/10 pt-9"><div class="flex flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left"><div class="flex items-center gap-3.5"><span class="grid h-11 w-11 place-items-center rounded-full bg-clay-500 font-display text-lg font-semibold text-sand-50"> M </span><div><p class="font-display text-[15px] font-semibold text-sand-50">Miriela Ulloa Santana</p><p class="text-[11px] font-bold tracking-[0.18em] text-sand-300/70 uppercase">${ssrInterpolate(unref(t).footer.tagline)}</p></div></div><p class="text-[13px] text-sand-300/70 italic">${ssrInterpolate(unref(t).footer.made)} <span aria-hidden="true">☕</span></p><div class="flex items-center gap-5"><span class="text-[12.5px] font-semibold text-sand-300/70"> © ${ssrInterpolate(unref(year))} · ${ssrInterpolate(unref(t).footer.rights)}</span><a href="#top" class="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-[12px] font-bold text-sand-200 transition-all hover:border-clay-400 hover:text-clay-300">${ssrInterpolate(unref(t).footer.backTop)} ↑ </a></div></div></footer></div></section>`);
		};
	}
});
//#endregion
//#region app/components/Contact.vue
var _sfc_setup$2 = Contact_vue_vue_type_script_setup_true_lang_default.setup;
Contact_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/Contact.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var Contact_default = Object.assign(Contact_vue_vue_type_script_setup_true_lang_default, { __name: "Contact" });
//#endregion
//#region app/components/WhatsAppFloat.vue?vue&type=script&setup=true&lang.ts
var WhatsAppFloat_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "WhatsAppFloat",
	__ssrInlineRender: true,
	setup(__props) {
		const { t } = useI18n();
		const waLink = computed(() => `${LINKS.whatsapp}?text=${encodeURIComponent(t.value.contact.waMessage)}`);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_WhatsAppIcon = WhatsAppIcon_default;
			_push(`<a${ssrRenderAttrs(mergeProps({
				href: waLink.value,
				target: "_blank",
				rel: "noreferrer",
				"aria-label": unref(t).contact.waSub,
				class: "group fixed right-5 bottom-5 z-30 sm:right-7 sm:bottom-7"
			}, _attrs))}><span class="pointer-events-none absolute top-1/2 right-full mr-4 hidden -translate-y-1/2 translate-x-2 rounded-full bg-ink-900 px-4 py-2.5 text-xs font-bold whitespace-nowrap text-sand-50 opacity-0 shadow-xl transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100 sm:block">${ssrInterpolate(unref(t).contact.waSub)}</span><span class="relative grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl shadow-[#25d366]/40 transition-all duration-300 group-hover:scale-110 group-hover:shadow-2xl group-hover:shadow-[#25d366]/50 sm:h-16 sm:w-16"><span aria-hidden="true" class="absolute inset-0 animate-ping rounded-full bg-[#25d366] opacity-25"></span>`);
			_push(ssrRenderComponent(_component_WhatsAppIcon, { class: "relative h-7 w-7 sm:h-8 sm:w-8" }, null, _parent));
			_push(`</span></a>`);
		};
	}
});
//#endregion
//#region app/components/WhatsAppFloat.vue
var _sfc_setup$1 = WhatsAppFloat_vue_vue_type_script_setup_true_lang_default.setup;
WhatsAppFloat_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/WhatsAppFloat.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var WhatsAppFloat_default = Object.assign(WhatsAppFloat_vue_vue_type_script_setup_true_lang_default, { __name: "WhatsAppFloat" });
//#endregion
//#region app/pages/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	setup(__props) {
		useI18n();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_Topbar = Topbar_default;
			const _component_Hero = Hero_default;
			const _component_AiSection = AiSection_default;
			const _component_Ways = Ways_default;
			const _component_Areas = Areas_default;
			const _component_Maps = Maps_default;
			const _component_Journey = Journey_default;
			const _component_Tools = Tools_default;
			const _component_Contact = Contact_default;
			const _component_WhatsAppFloat = WhatsAppFloat_default;
			_push(`<div${ssrRenderAttrs(mergeProps({ class: "min-h-screen" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_Topbar, null, null, _parent));
			_push(`<main>`);
			_push(ssrRenderComponent(_component_Hero, null, null, _parent));
			_push(ssrRenderComponent(_component_AiSection, null, null, _parent));
			_push(ssrRenderComponent(_component_Ways, null, null, _parent));
			_push(ssrRenderComponent(_component_Areas, null, null, _parent));
			_push(ssrRenderComponent(_component_Maps, null, null, _parent));
			_push(ssrRenderComponent(_component_Journey, null, null, _parent));
			_push(ssrRenderComponent(_component_Tools, null, null, _parent));
			_push(ssrRenderComponent(_component_Contact, null, null, _parent));
			_push(`</main>`);
			_push(ssrRenderComponent(_component_WhatsAppFloat, null, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/pages/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var pages_default = index_vue_vue_type_script_setup_true_lang_default;

export { pages_default as default };
//# sourceMappingURL=pages-Dl3M4CRb.mjs.map
