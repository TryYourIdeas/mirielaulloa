import { defineProdDiagnostics } from 'nostics';
import { ansiFormatter } from 'nostics/formatters/ansi';
import { getCurrentScope, ref, watchEffect, getCurrentInstance, onBeforeUnmount, onDeactivated, onActivated, shallowReactive, reactive, effectScope, hasInjectionContext, createApp, provide, onErrorCaptured, onServerPrefetch, unref, createVNode, resolveDynamicComponent, inject, defineAsyncComponent, mergeProps, defineComponent, toRef, createElementBlock, h, computed, isRef, isVNode, createCommentVNode, customRef, shallowRef, cloneVNode, isReadonly, toRaw, Suspense, Fragment, useSSRContext, isShallow, isReactive, toValue, resolveComponent, nextTick, queuePostFlushCb } from 'vue';
import { B as createError, ar as klona, as as getRequestHeader, at as isEqual, au as setCookie, av as getCookie, aw as deleteCookie, a4 as $fetch, ax as baseURL, ay as hasProtocol, az as isScriptProtocol, Y as joinURL, aA as defu, aB as withoutTrailingSlash, aC as titleCase, aj as parseURL, aD as createNitroRouteRuleMatcher, aE as stringifyQuery, al as withQuery, aF as sanitizeStatusCode, Q as encodePath, aG as decodePath, aH as defuFn, am as withLeadingSlash, aI as withBase, a7 as withTrailingSlash, aJ as parseQuery, aK as digest } from '../nitro/nitro.mjs';
import { RouterView, createMemoryHistory, createRouter, START_LOCATION } from 'vue-router';
import { isPlainObject } from '@vue/shared';
import { setActivePinia, createPinia, shouldHydrate } from 'pinia';
import { fnv1a64Base36 } from 'fnv1a-64';
import { identify } from 'object-identity';
import * as import_unhead_plugins from 'unhead/plugins';
import { FlatMetaPlugin, defineHeadPlugin, TemplateParamsPlugin } from 'unhead/plugins';
import { walkResolver, hasOwn, processTemplateParams } from 'unhead/utils';
import { _api, addAPIProvider, setCustomIconsLoader } from '@iconify/vue';
import { ssrRenderSuspense, ssrRenderComponent, ssrRenderVNode, ssrRenderAttrs } from 'vue/server-renderer';
import { i as injectHead$1, V as VueResolver, h as headSymbol } from '../_/server.mjs';

function useHead(input, options = {}) {
  const head = options.head || injectHead$1();
  return head.ssr ? head.push(input || {}, options) : clientUseHead(head, input, options);
}
function clientUseHead(head, input, options = {}) {
  const scope = getCurrentScope();
  if (scope && !scope.active) {
    return { patch() {
    }, dispose() {
    }, _i: -1 };
  }
  const deactivated = ref(false);
  if (options.onRendered && scope) {
    const _onRendered = options.onRendered;
    options = { ...options, onRendered: (ctx) => scope.run(() => _onRendered(ctx)) };
  }
  let entry;
  watchEffect(() => {
    const i = deactivated.value ? {} : walkResolver(input, VueResolver);
    if (entry) {
      entry.patch(i);
    } else {
      entry = head.push(i, options);
    }
  });
  const vm = getCurrentInstance();
  if (vm) {
    onBeforeUnmount(() => {
      entry.dispose();
    });
    onDeactivated(() => {
      deactivated.value = true;
    });
    onActivated(() => {
      deactivated.value = false;
    });
  }
  return entry;
}
function normalizeSeoMetaInput(input) {
  if (input._flatMeta)
    return input;
  const meta = {};
  for (const key in input) {
    if (!hasOwn(input, key) || key === "title" || key === "titleTemplate")
      continue;
    meta[key] = input[key];
  }
  return {
    title: input.title,
    titleTemplate: input.titleTemplate,
    _flatMeta: meta
  };
}
function useSeoMeta(input = {}, options = {}) {
  const head = options.head || injectHead$1();
  head.use(FlatMetaPlugin);
  const entry = useHead(normalizeSeoMetaInput(input), options);
  const corePatch = entry.patch;
  if (!entry.__patched) {
    entry.patch = (input2) => corePatch(normalizeSeoMetaInput(input2));
    entry.__patched = true;
  }
  return entry;
}

function flatHooks(configHooks, hooks = {}, parentName) {
	for (const key in configHooks) {
		const subHook = configHooks[key];
		const name = parentName ? `${parentName}:${key}` : key;
		if (typeof subHook === "object" && subHook !== null) flatHooks(subHook, hooks, name);
		else if (typeof subHook === "function") hooks[name] = subHook;
	}
	return hooks;
}
const createTask = /* @__PURE__ */ (() => {
	if (console.createTask) return console.createTask;
	const defaultTask = { run: (fn) => fn() };
	return () => defaultTask;
})();
function callHooks(hooks, args, startIndex, task) {
	for (let i = startIndex; i < hooks.length; i += 1) try {
		const result = task ? task.run(() => hooks[i](...args)) : hooks[i](...args);
		if (result && typeof result.then === "function") return Promise.resolve(result).then(() => callHooks(hooks, args, i + 1, task));
	} catch (error) {
		return Promise.reject(error);
	}
}
function serialTaskCaller(hooks, args, name) {
	if (hooks.length > 0) return callHooks(hooks, args, 0, createTask(name));
}
function parallelTaskCaller(hooks, args, name) {
	if (hooks.length > 0) {
		const task = createTask(name);
		return Promise.all(hooks.map((hook) => task.run(() => hook(...args))));
	}
}
function callEachWith(callbacks, arg0) {
	for (const callback of [...callbacks]) callback(arg0);
}
var Hookable = class {
	_hooks;
	_before;
	_after;
	_deprecatedHooks;
	_deprecatedMessages;
	constructor() {
		this._hooks = {};
		this._before = void 0;
		this._after = void 0;
		this._deprecatedMessages = void 0;
		this._deprecatedHooks = {};
		this.hook = this.hook.bind(this);
		this.callHook = this.callHook.bind(this);
		this.callHookWith = this.callHookWith.bind(this);
	}
	hook(name, function_, options = {}) {
		if (!name || typeof function_ !== "function") return () => {};
		const originalName = name;
		let dep;
		while (this._deprecatedHooks[name]) {
			dep = this._deprecatedHooks[name];
			name = dep.to;
		}
		if (dep && !options.allowDeprecated) {
			let message = dep.message;
			if (!message) message = `${originalName} hook has been deprecated` + (dep.to ? `, please use ${dep.to}` : "");
			if (!this._deprecatedMessages) this._deprecatedMessages = /* @__PURE__ */ new Set();
			if (!this._deprecatedMessages.has(message)) {
				console.warn(message);
				this._deprecatedMessages.add(message);
			}
		}
		if (!function_.name) try {
			Object.defineProperty(function_, "name", {
				get: () => "_" + name.replace(/\W+/g, "_") + "_hook_cb",
				configurable: true
			});
		} catch {}
		this._hooks[name] = this._hooks[name] || [];
		this._hooks[name].push(function_);
		return () => {
			if (function_) {
				this.removeHook(name, function_);
				function_ = void 0;
			}
		};
	}
	hookOnce(name, function_) {
		let _unreg;
		let _function = (...arguments_) => {
			if (typeof _unreg === "function") _unreg();
			_unreg = void 0;
			_function = void 0;
			return function_(...arguments_);
		};
		_unreg = this.hook(name, _function);
		return _unreg;
	}
	removeHook(name, function_) {
		const hooks = this._hooks[name];
		if (hooks) {
			const index = hooks.indexOf(function_);
			if (index !== -1) hooks.splice(index, 1);
			if (hooks.length === 0) this._hooks[name] = void 0;
		}
	}
	clearHook(name) {
		this._hooks[name] = void 0;
	}
	deprecateHook(name, deprecated) {
		this._deprecatedHooks[name] = typeof deprecated === "string" ? { to: deprecated } : deprecated;
		const _hooks = this._hooks[name] || [];
		this._hooks[name] = void 0;
		for (const hook of _hooks) this.hook(name, hook);
	}
	deprecateHooks(deprecatedHooks) {
		for (const name in deprecatedHooks) this.deprecateHook(name, deprecatedHooks[name]);
	}
	addHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		const removeFns = Object.keys(hooks).map((key) => this.hook(key, hooks[key]));
		return () => {
			for (const unreg of removeFns) unreg();
			removeFns.length = 0;
		};
	}
	removeHooks(configHooks) {
		const hooks = flatHooks(configHooks);
		for (const key in hooks) this.removeHook(key, hooks[key]);
	}
	removeAllHooks() {
		this._hooks = {};
	}
	callHook(name, ...args) {
		return this.callHookWith(serialTaskCaller, name, args);
	}
	callHookParallel(name, ...args) {
		return this.callHookWith(parallelTaskCaller, name, args);
	}
	callHookWith(caller, name, args) {
		const event = this._before || this._after ? {
			name,
			args,
			context: {}
		} : void 0;
		if (this._before) callEachWith(this._before, event);
		const result = caller(this._hooks[name] ? [...this._hooks[name]] : [], args, name);
		if (result instanceof Promise) return result.finally(() => {
			if (this._after && event) callEachWith(this._after, event);
		});
		if (this._after && event) callEachWith(this._after, event);
		return result;
	}
	beforeEach(function_) {
		this._before = this._before || [];
		this._before.push(function_);
		return () => {
			if (this._before !== void 0) {
				const index = this._before.indexOf(function_);
				if (index !== -1) this._before.splice(index, 1);
			}
		};
	}
	afterEach(function_) {
		this._after = this._after || [];
		this._after.push(function_);
		return () => {
			if (this._after !== void 0) {
				const index = this._after.indexOf(function_);
				if (index !== -1) this._after.splice(index, 1);
			}
		};
	}
};
function createHooks() {
	return new Hookable();
}

function _getAsyncLocalStorage() {
	return globalThis.AsyncLocalStorage || globalThis.process?.getBuiltinModule?.("node:async_hooks")?.AsyncLocalStorage;
}
const _WeakRef = globalThis.WeakRef || class StrongRef {
	#value;
	constructor(value) {
		this.#value = value;
	}
	deref() {
		return this.#value;
	}
};
function createContext(opts = {}) {
	let currentInstance;
	let isSingleton = false;
	const checkConflict = (instance) => {
		if (currentInstance && currentInstance !== instance) throw new Error("Context conflict");
	};
	let als;
	if (opts.asyncContext) {
		const _AsyncLocalStorage = opts.AsyncLocalStorage || _getAsyncLocalStorage();
		if (_AsyncLocalStorage) als = new _AsyncLocalStorage();
		else console.warn("[unctx] `AsyncLocalStorage` is not provided.");
	}
	const _wrapInstance = (instance) => als && instance !== null && typeof instance === "object" ? { __unctx_weak: new _WeakRef(instance) } : instance;
	const _unwrapInstance = (store) => store && store.__unctx_weak ? store.__unctx_weak.deref() : store;
	const _getCurrentInstance = () => {
		if (als) {
			const store = als.getStore();
			if (store !== void 0) return _unwrapInstance(store);
		}
		return currentInstance;
	};
	return {
		use: () => {
			const _instance = _getCurrentInstance();
			if (_instance === void 0) throw new Error("Context is not available");
			return _instance;
		},
		tryUse: () => {
			return _getCurrentInstance() ?? null;
		},
		set: (instance, replace) => {
			if (!replace) checkConflict(instance);
			currentInstance = instance;
			isSingleton = true;
		},
		unset: () => {
			currentInstance = void 0;
			isSingleton = false;
		},
		call: (instance, callback) => {
			checkConflict(instance);
			currentInstance = instance;
			try {
				return als ? als.run(_wrapInstance(instance), callback) : callback();
			} finally {
				if (!isSingleton) currentInstance = void 0;
			}
		},
		async callAsync(instance, callback) {
			currentInstance = instance;
			const onRestore = () => {
				currentInstance = instance;
			};
			const onLeave = () => currentInstance === instance ? onRestore : void 0;
			asyncHandlers.add(onLeave);
			try {
				const r = als ? als.run(_wrapInstance(instance), callback) : callback();
				if (!isSingleton) currentInstance = void 0;
				return await r;
			} finally {
				asyncHandlers.delete(onLeave);
			}
		}
	};
}
function createNamespace(defaultOpts = {}) {
	const contexts = {};
	return { get(key, opts = {}) {
		if (!contexts[key]) contexts[key] = createContext({
			...defaultOpts,
			...opts
		});
		return contexts[key];
	} };
}
const _globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof global !== "undefined" ? global : {};
const globalKey = "__unctx__";
const defaultNamespace = _globalThis[globalKey] || (_globalThis[globalKey] = createNamespace());
const getContext = (key, opts = {}) => defaultNamespace.get(key, opts);
const asyncHandlersKey = "__unctx_async_handlers__";
const asyncHandlers = _globalThis[asyncHandlersKey] || (_globalThis[asyncHandlersKey] = /* @__PURE__ */ new Set());
function executeAsync(function_) {
	const restores = [];
	for (const leaveHandler of asyncHandlers) {
		const restore = leaveHandler();
		if (restore) restores.push(restore);
	}
	const restore = () => {
		for (const restore of restores) restore();
	};
	let awaitable = function_();
	if (awaitable && typeof awaitable === "object" && "catch" in awaitable) awaitable = awaitable.catch((error) => {
		restore();
		throw error;
	});
	return [awaitable, restore];
}

//#region node_modules/nuxt/dist/app/diagnostics/_shared.js
/**
* Shared configuration for the runtime (E<N>xxx) diagnostics catalogs.
*
* Catalogs are split by domain and imported directly where used (no barrel),
* so the browser bundle only pulls in the codes a module references. Pair the
* pure-call annotations on each `defineDiagnostics()` with dev-guarded,
* statement-level report calls so report-only diagnostics strip from production.
*
* Codes are stable, fully-qualified `NUXT_E<NNNN>` identifiers. Codes with a
* dedicated docs page resolve a `see:` URL via {@link docsBase}; the rest opt
* out with `docs: false`.
*/
function docsBase(code) {
	return `https://nuxt.com/docs/4.x/errors/${code.replace("NUXT_", "").toLowerCase()}`;
}
var ansi = (open, close) => (s) => `\x1B[${open}m${s}\x1B[${close}m`;
var colors = {
	red: ansi(31, 39),
	yellow: ansi(33, 39),
	cyan: ansi(36, 39),
	gray: ansi(90, 39),
	bold: ansi(1, 22),
	dim: ansi(2, 22)
};
ansiFormatter(colors);
var prodReporter = (diagnostic) => {
	console.error(`[${diagnostic.name}]`);
};
var prodReporters = [prodReporter];
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/core.js
/**
* E1xxx
* Core / Nuxt-instance / lifecycle runtime diagnostics.
*/
var appDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fnuxt.config.mjs
var nuxtLinkDefaults = {
	"componentName": "NuxtLink"};
var asyncDataDefaults = { "deep": false };
var fetchDefaults = {};
//#endregion
//#region node_modules/nuxt/dist/app/nuxt.js
function getNuxtAppCtx(id = "nuxt-app") {
	return getContext(id, { asyncContext: false });
}
var NuxtPluginIndicator = "__nuxt_plugin";
/** @since 3.0.0 */
function createNuxtApp(options) {
	let hydratingCount = 0;
	const nuxtApp = {
		_id: options.id || "nuxt-app",
		_scope: effectScope(),
		provide: void 0,
		versions: {
			get nuxt() {
				return "4.5.2";
			},
			get vue() {
				return nuxtApp.vueApp.version;
			}
		},
		payload: shallowReactive({
			...options.ssrContext?.payload || {},
			data: shallowReactive({}),
			state: reactive({}),
			once: /* @__PURE__ */ new Set(),
			_errors: shallowReactive({})
		}),
		static: { data: {} },
		runWithContext(fn) {
			if (nuxtApp._scope.active && !getCurrentScope()) return nuxtApp._scope.run(() => callWithNuxt(nuxtApp, fn));
			return callWithNuxt(nuxtApp, fn);
		},
		isHydrating: false,
		deferHydration() {
			if (!nuxtApp.isHydrating) return () => {};
			hydratingCount++;
			let called = false;
			return () => {
				if (called) return;
				called = true;
				hydratingCount--;
				if (hydratingCount === 0) {
					nuxtApp.isHydrating = false;
					return nuxtApp.callHook("app:suspense:resolve");
				}
			};
		},
		_asyncDataPromises: {},
		_asyncData: shallowReactive({}),
		_state: shallowReactive({}),
		_payloadRevivers: {},
		...options
	};
	nuxtApp.payload.serverRendered = true;
	if (nuxtApp.ssrContext) {
		nuxtApp.payload.path = nuxtApp.ssrContext.url;
		nuxtApp.ssrContext.nuxt = nuxtApp;
		nuxtApp.ssrContext.payload = nuxtApp.payload;
		nuxtApp.ssrContext.config = {
			public: nuxtApp.ssrContext.runtimeConfig.public,
			app: nuxtApp.ssrContext.runtimeConfig.app
		};
	}
	nuxtApp.hooks = createHooks();
	nuxtApp.hook = nuxtApp.hooks.hook;
	{
		const contextCaller = async function(hooks, args) {
			for (const hook of hooks) await nuxtApp.runWithContext(() => hook(...args));
		};
		nuxtApp.hooks.callHook = (name, ...args) => nuxtApp.hooks.callHookWith(contextCaller, name, args);
	}
	nuxtApp.callHook = nuxtApp.hooks.callHook;
	nuxtApp.provide = (name, value) => {
		const $name = "$" + name;
		defineGetter(nuxtApp, $name, value);
		defineGetter(nuxtApp.vueApp.config.globalProperties, $name, value);
	};
	defineGetter(nuxtApp.vueApp, "$nuxt", nuxtApp);
	defineGetter(nuxtApp.vueApp.config.globalProperties, "$nuxt", nuxtApp);
	const runtimeConfig = options.ssrContext.runtimeConfig;
	nuxtApp.provide("config", runtimeConfig);
	return nuxtApp;
}
/** @since 3.12.0 */
function registerPluginHooks(nuxtApp, plugin) {
	if (plugin.hooks) nuxtApp.hooks.addHooks(plugin.hooks);
}
/** @since 3.0.0 */
async function applyPlugin(nuxtApp, plugin) {
	if (typeof plugin === "function") {
		const run = () => nuxtApp.runWithContext(() => plugin(nuxtApp));
		const { provide } = await run() || {};
		if (provide && typeof provide === "object") for (const key in provide) nuxtApp.provide(key, provide[key]);
	}
}
/** @since 3.0.0 */
async function applyPlugins(nuxtApp, plugins) {
	return applyPluginsWithDependencies(nuxtApp, plugins);
}
async function applyPluginsWithDependencies(nuxtApp, plugins) {
	const resolvedPlugins = /* @__PURE__ */ new Set();
	const unresolvedPlugins = [];
	const parallels = [];
	let error;
	let promiseDepth = 0;
	async function executePlugin(plugin) {
		const unresolvedPluginsForThisPlugin = plugin.dependsOn?.filter((name) => plugins.some((p) => p._name === name) && !resolvedPlugins.has(name)) ?? [];
		if (unresolvedPluginsForThisPlugin.length > 0) unresolvedPlugins.push([new Set(unresolvedPluginsForThisPlugin), plugin]);
		else {
			const promise = applyPlugin(nuxtApp, plugin).then(async () => {
				if (plugin._name) {
					resolvedPlugins.add(plugin._name);
					await Promise.all(unresolvedPlugins.map(async ([dependsOn, unexecutedPlugin]) => {
						if (dependsOn.has(plugin._name)) {
							dependsOn.delete(plugin._name);
							if (dependsOn.size === 0) {
								promiseDepth++;
								await executePlugin(unexecutedPlugin);
							}
						}
					}));
				}
			}).catch((e) => {
				if (!plugin.parallel && !nuxtApp.payload.error) throw e;
				error ||= e;
			});
			if (plugin.parallel) parallels.push(promise);
			else await promise;
		}
	}
	for (const plugin of plugins) registerPluginHooks(nuxtApp, plugin);
	for (const plugin of plugins) await executePlugin(plugin);
	await Promise.all(parallels);
	if (promiseDepth) for (let i = 0; i < promiseDepth; i++) await Promise.all(parallels);
	if (error) throw nuxtApp.payload.error || error;
}
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtPlugin(plugin) {
	if (typeof plugin === "function") return plugin;
	const _name = plugin._name || plugin.name;
	delete plugin.name;
	return Object.assign(plugin.setup || (() => {}), plugin, {
		[NuxtPluginIndicator]: true,
		_name
	});
}
var definePayloadPlugin = defineNuxtPlugin;
/**
* Ensures that the setup function passed in has access to the Nuxt instance via `useNuxtApp`.
* @param nuxt A Nuxt instance
* @param setup The function to call
* @since 3.0.0
*/
function callWithNuxt(nuxt, setup, args) {
	const fn = () => setup();
	const nuxtAppCtx = getNuxtAppCtx(nuxt._id);
	return nuxt.vueApp.runWithContext(() => nuxtAppCtx.callAsync(nuxt, fn));
}
function tryUseNuxtApp(id) {
	let nuxtAppInstance;
	if (hasInjectionContext()) nuxtAppInstance = getCurrentInstance()?.appContext.app.$nuxt;
	nuxtAppInstance ||= getNuxtAppCtx(id).tryUse();
	return nuxtAppInstance || null;
}
function useNuxtApp(id) {
	const nuxtAppInstance = tryUseNuxtApp(id);
	if (!nuxtAppInstance) throw appDiagnostics.NUXT_E1001();
	return nuxtAppInstance;
}
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function useRuntimeConfig(_event) {
	return useNuxtApp().$config;
}
function defineGetter(obj, key, val) {
	Object.defineProperty(obj, key, { get: () => val });
}

function endIndex(str, min, len) {
	const index = str.indexOf(";", min);
	return index === -1 ? len : index;
}
function eqIndex(str, min, max) {
	const index = str.indexOf("=", min);
	return index < max ? index : -1;
}
function valueSlice(str, min, max) {
	if (min === max) return "";
	let start = min;
	let end = max;
	do {
		const code = str.charCodeAt(start);
		if (code !== 32 && code !== 9) break;
	} while (++start < end);
	while (end > start) {
		const code = str.charCodeAt(end - 1);
		if (code !== 32 && code !== 9) break;
		end--;
	}
	return str.slice(start, end);
}
const NullObject = /* @__PURE__ */ (() => {
	const C = function() {};
	C.prototype = Object.create(null);
	return C;
})();
function parse(str, options) {
	const obj = new NullObject();
	const len = str.length;
	if (len < 2) return obj;
	const dec = options?.decode || decode;
	const allowMultiple = options?.allowMultiple || false;
	let index = 0;
	do {
		const eqIdx = eqIndex(str, index, len);
		if (eqIdx === -1) break;
		const endIdx = endIndex(str, index, len);
		if (eqIdx > endIdx) {
			index = str.lastIndexOf(";", eqIdx - 1) + 1;
			continue;
		}
		const key = valueSlice(str, index, eqIdx);
		if (options?.filter && !options.filter(key)) {
			index = endIdx + 1;
			continue;
		}
		const val = dec(valueSlice(str, eqIdx + 1, endIdx));
		if (allowMultiple) {
			const existing = obj[key];
			if (existing === void 0) obj[key] = val;
			else if (Array.isArray(existing)) existing.push(val);
			else obj[key] = [existing, val];
		} else if (obj[key] === void 0) obj[key] = val;
		index = endIdx + 1;
	} while (index < len);
	return obj;
}
function decode(str) {
	if (!str.includes("%")) return str;
	try {
		return decodeURIComponent(str);
	} catch {
		return str;
	}
}

//#region \0rolldown/runtime.js
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __exportAll = (all, no_symbols) => {
	let target = {};
	for (var name in all) __defProp(target, name, {
		get: all[name],
		enumerable: true
	});
	__defProp(target, Symbol.toStringTag, { value: "Module" });
	return target;
};
var __copyProps = (to, from, except, desc) => {
	if (from && typeof from === "object" || typeof from === "function") for (var keys = __getOwnPropNames(from), i = 0, n = keys.length, key; i < n; i++) {
		key = keys[i];
		if (!__hasOwnProp.call(to, key) && key !== except) __defProp(to, key, {
			get: ((k) => from[k]).bind(null, key),
			enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
		});
	}
	return to;
};
var __reExport = (target, mod, secondTarget) => (__copyProps(target, mod, "default"), secondTarget);
//#endregion
//#region node_modules/nuxt/dist/app/components/injections.js
var LayoutMetaSymbol = Symbol("layout-meta");
var PageRouteSymbol = Symbol("route");
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/navigation.js
/**
* E2xxx
* Navigation / routing / middleware runtime diagnostics.
*/
var navigationDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region node_modules/nuxt/dist/app/composables/router.js
/** @since 3.0.0 */
var useRouter = () => {
	return useNuxtApp()?.$router;
};
/**
* Whether the current effect scope is (a descendant of) the component instance's scope.
* A detached scope (e.g. `createSharedComposable`) outlives the component, so the
* per-page route injected there would freeze after navigation (#18903).
*/
function isScopeWithinInstance(instance) {
	const instanceScope = instance.scope;
	let scope = getCurrentScope();
	while (scope) {
		if (scope === instanceScope) return true;
		scope = scope.parent;
	}
	return false;
}
/** @since 3.0.0 */
var useRoute$1 = (() => {
	if (hasInjectionContext()) {
		const instance = getCurrentInstance();
		if (!instance || isScopeWithinInstance(instance)) return inject(PageRouteSymbol, useNuxtApp()._route);
	}
	return useNuxtApp()._route;
});
/** @since 3.0.0 */
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtRouteMiddleware(middleware) {
	return middleware;
}
/** @since 3.0.0 */
var isProcessingMiddleware = () => {
	try {
		if (useNuxtApp()._processingMiddleware) return true;
	} catch {
		return false;
	}
	return false;
};
var HTML_ATTR_UNSAFE_RE = /[&"'<>]/g;
var HTML_ATTR_ENCODE_MAP = {
	"&": "&amp;",
	"\"": "&quot;",
	"'": "&#x27;",
	"<": "&lt;",
	">": "&gt;"
};
function encodeForHtmlAttr(value) {
	return value.replace(HTML_ATTR_UNSAFE_RE, (c) => HTML_ATTR_ENCODE_MAP[c]);
}
/**
* A helper that aids in programmatic navigation within your Nuxt application.
*
* Can be called on the server and on the client, within pages, route middleware, plugins, and more.
* @param {RouteLocationRaw | undefined | null} [to] - The route to navigate to. Accepts a route object, string path, `undefined`, or `null`. Defaults to '/'.
* @param {NavigateToOptions} [options] - Optional customization for controlling the behavior of the navigation.
* @returns {Promise<void | NavigationFailure | false> | false | void | RouteLocationRaw} The navigation result, which varies depending on context and options.
* @see https://nuxt.com/docs/4.x/api/utils/navigate-to
* @since 3.0.0
*/
var navigateTo = (to, options) => {
	to ||= "/";
	const toPath = typeof to === "string" ? to : "path" in to ? resolveRouteObject(to) : useRouter().resolve(to).href;
	const isExternalHost = hasProtocol(toPath, { acceptRelative: true });
	const isExternal = options?.external || isExternalHost;
	if (isExternal) {
		if (!options?.external) throw navigationDiagnostics.NUXT_E2001({ toPath });
		const { protocol } = new URL(toPath, "http://localhost");
		if (protocol && isScriptProtocol(protocol)) throw navigationDiagnostics.NUXT_E2002({
			toPath,
			protocol
		});
	}
	const inMiddleware = isProcessingMiddleware();
	const router = useRouter();
	const nuxtApp = useNuxtApp();
	if (nuxtApp.ssrContext) {
		const fullPath = typeof to === "string" || isExternal ? toPath : router.resolve(to).fullPath || "/";
		const location = isExternal ? toPath : joinURL((/* @__PURE__ */ useRuntimeConfig()).app.baseURL, fullPath);
		const redirect = async function(response) {
			await nuxtApp.callHook("app:redirected");
			const encodedHeader = encodeURL(location, isExternalHost);
			const encodedLoc = encodeForHtmlAttr(encodedHeader);
			nuxtApp.ssrContext["~renderResponse"] = {
				statusCode: sanitizeStatusCode(options?.redirectCode || 302, 302),
				body: `<!DOCTYPE html><html><head><meta http-equiv="refresh" content="0; url=${encodedLoc}"></head></html>`,
				headers: { location: encodedHeader }
			};
			return response;
		};
		if (!isExternal && inMiddleware) {
			router.afterEach((final) => final.fullPath === fullPath ? redirect(false) : void 0);
			return to;
		}
		return redirect(!inMiddleware ? void 0 : false);
	}
	if (isExternal) {
		nuxtApp._scope.stop();
		if (options?.replace) (void 0).replace(toPath);
		else (void 0).href = toPath;
		if (inMiddleware) {
			if (!nuxtApp.isHydrating) return false;
			return new Promise(() => {});
		}
		return Promise.resolve();
	}
	const encodedTo = typeof to === "string" ? encodeRoutePath(to) : to;
	return options?.replace ? router.replace(encodedTo) : router.push(encodedTo);
};
/**
* @internal
*/
function resolveRouteObject(to) {
	return withQuery(to.path || "", to.query || {}) + (to.hash || "");
}
/**
* @internal
*/
function encodeURL(location, isExternalHost = false) {
	const url = new URL(location, "http://localhost");
	if (!isExternalHost) return url.pathname.replace(/^\/{2,}/, "/") + url.search + url.hash;
	if (location.startsWith("//")) return url.toString().replace(url.protocol, "");
	return url.toString();
}
/**
* Encode the pathname of a route location string. Ensures decoded paths like
* `/café` are percent-encoded to match vue-router's encoded route records.
* Already-encoded paths are not double-encoded.
* @internal
*/
function encodeRoutePath(url) {
	const parsed = parseURL(url);
	return encodePath(decodePath(parsed.pathname)) + parsed.search + parsed.hash;
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/error.js
var NUXT_ERROR_SIGNATURE = "__nuxt_error";
/** @since 3.0.0 */
var useError = /* @__NO_SIDE_EFFECTS__ */ () => toRef(useNuxtApp().payload, "error");
/** @since 3.0.0 */
var showError = (error) => {
	const nuxtError = createError$1(error);
	try {
		const error = /* @__PURE__ */ useError();
		error.value ||= nuxtError;
	} catch {
		throw nuxtError;
	}
	return nuxtError;
};
/**
* Show the error page unless the current client is a crawler, in which case the
* bot receives the already server-rendered HTML instead (#32137, #35338).
*
* @internal
*/
var _showErrorUnlessCrawler = async (nuxtApp, error) => {
	await nuxtApp.runWithContext(() => showError(error));
};
/** @since 3.0.0 */
var isNuxtError = (error) => !!error && typeof error === "object" && "__nuxt_error" in error;
/** @since 3.0.0 */
var createError$1 = (error) => {
	if (typeof error !== "string" && error.statusText) error.message ??= error.statusText;
	const nuxtError = createError(error);
	Object.defineProperty(nuxtError, NUXT_ERROR_SIGNATURE, {
		value: true,
		configurable: false,
		writable: false
	});
	Object.defineProperty(nuxtError, "status", {
		get: () => nuxtError.statusCode,
		configurable: true
	});
	Object.defineProperty(nuxtError, "statusText", {
		get: () => nuxtError.statusMessage,
		configurable: true
	});
	return nuxtError;
};
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Ffetch.mjs
if (!globalThis.$fetch) globalThis.$fetch = $fetch.create({ baseURL: baseURL() });
var $fetch$2 = globalThis.$fetch;
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fglobal-polyfills.mjs
if (!("global" in globalThis)) globalThis.global = globalThis;
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/head.js
/**
* E6xxx
* Head / unhead runtime diagnostics.
*/
var unheadDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region node_modules/nuxt/dist/head/runtime/composables.js
/**
* Injects the head client from the Nuxt context or Vue inject.
*/
function injectHead(nuxtApp) {
	const nuxt = nuxtApp || useNuxtApp();
	return nuxt.ssrContext?.head || nuxt.runWithContext(() => {
		if (hasInjectionContext()) {
			const head = inject(headSymbol);
			if (!head) throw unheadDiagnostics.NUXT_E6001();
			return head;
		}
	});
}
function useHead$1(input, options = {}) {
	const head = options.head || injectHead(options.nuxt);
	return useHead(input, {
		head,
		...options
	});
}
function useSeoMeta$1(input, options = {}) {
	const head = options.head || injectHead(options.nuxt);
	return useSeoMeta(input, {
		head,
		...options
	});
}
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/state.js
/**
* E7xxx
* Payload / state / cookie runtime diagnostics.
*/
var stateDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/manifest.js
/**
* E5xxx
* App manifest / route-rules runtime diagnostics.
*/
var manifestDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region node_modules/nuxt/dist/app/components/utils.js
var ROUTE_KEY_PARENTHESES_RE$1 = /(:\w+)\([^)]+\)/g;
var ROUTE_KEY_SYMBOLS_RE$1 = /(:\w+)[?+*]/g;
var ROUTE_KEY_NORMAL_RE$1 = /:\w+/g;
function generateRouteKey$1(route) {
	const source = route?.meta.key ?? route.path.replace(ROUTE_KEY_PARENTHESES_RE$1, "$1").replace(ROUTE_KEY_SYMBOLS_RE$1, "$1").replace(ROUTE_KEY_NORMAL_RE$1, (r) => route.params[r.slice(1)]?.toString() || "");
	return typeof source === "function" ? source(route) : source;
}
/**
* Utility used within router guards
* return true if the route has been changed with a page change during navigation
*/
function isChangingPage(to, from) {
	if (to === from || from === START_LOCATION) return false;
	if (generateRouteKey$1(to) !== generateRouteKey$1(from)) return true;
	if (to.matched.every((comp, index) => comp.components && comp.components.default === from.matched[index]?.components?.default)) return false;
	return true;
}
var VALID_TAG_RE = /^[a-z][a-z0-9-]*$/i;
/** Return `tag` if it is a safe HTML tag name, otherwise `fallback`. */
function sanitizeTag(tag, fallback) {
	return tag && VALID_TAG_RE.test(tag) ? tag : fallback;
}
//#endregion
//#region node_modules/nuxt/dist/pages/runtime/router.options.js
var router_options_default = { scrollBehavior(to, from, savedPosition) {
	const nuxtApp = useNuxtApp();
	const router = useRouter();
	const hashScrollBehaviour = router.options?.scrollBehaviorType ?? "auto";
	if (to.path.replace(/\/$/, "") === from.path.replace(/\/$/, "")) {
		if (from.hash && !to.hash) return savedPosition ?? {
			left: 0,
			top: 0
		};
		if (to.hash) return {
			el: to.hash,
			top: _getHashElementScrollMarginTop(to.hash),
			behavior: hashScrollBehaviour
		};
		return false;
	}
	if ((typeof to.meta.scrollToTop === "function" ? to.meta.scrollToTop(to, from) : to.meta.scrollToTop) === false) return false;
	if (from === START_LOCATION) return _calculatePosition(to, from, savedPosition, hashScrollBehaviour);
	return new Promise((resolve) => {
		const doScroll = () => {
			requestAnimationFrame(() => {
				if (router.currentRoute.value.fullPath !== to.fullPath) {
					resolve(false);
					return;
				}
				resolve(_calculatePosition(to, from, savedPosition, hashScrollBehaviour));
			});
		};
		nuxtApp.hooks.hookOnce("page:loading:end", () => {
			const transitionPromise = nuxtApp["~transitionPromise"];
			if (transitionPromise) transitionPromise.then(doScroll);
			else doScroll();
		});
	});
} };
function _getHashElementScrollMarginTop(selector) {
	try {
		const elem = (void 0).querySelector(selector);
		if (elem) return (Number.parseFloat(getComputedStyle(elem).scrollMarginTop) || 0) + (Number.parseFloat(getComputedStyle((void 0).documentElement).scrollPaddingTop) || 0);
	} catch {}
	return 0;
}
function _calculatePosition(to, from, savedPosition, defaultHashScrollBehaviour) {
	if (savedPosition) return savedPosition;
	if (to.hash) return {
		el: to.hash,
		top: _getHashElementScrollMarginTop(to.hash),
		behavior: isChangingPage(to, from) ? defaultHashScrollBehaviour : "instant"
	};
	return {
		left: 0,
		top: 0
	};
}
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default = {
	hashMode: false,
	scrollBehaviorType: "auto",
	...router_options_default
};
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Froute-rules.mjs
var sensitiveMatcher = /* @__PURE__ */ (() => {
	const $0 = { prerender: true }, $1 = {}, $2 = { payload: false };
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1);
		if (p === "/__nuxt_content/content/sql_dump.txt") r.push({ data: $0 });
		else if (p === "/_nuxt") r.push({ data: $1 });
		else if (p.charCodeAt(p.length - 1) === 47) {
			if (p === "/__nuxt_content/content/sql_dump.txt/") r.push({ data: $0 });
			else if (p === "/_nuxt/") r.push({ data: $1 });
		}
		let s = p.split("/");
		if (s.length > 1 && s[s.length - 1] === "") {
			s.pop();
			p = p.slice(0, -1);
		}
		let l = s.length;
		if (l > 1) {
			if (s[1] === "__nuxt_content") r.push({
				data: $2,
				params: { "_": p.slice(16) }
			});
			else if (s[1] === "_og") {
				if (l > 2) {
					if (s[2] === "d") r.push({
						data: $1,
						params: { "_": p.slice(7) }
					});
					else if (s[2] === "r") r.push({
						data: $1,
						params: { "_": p.slice(7) }
					});
					else if (s[2] === "s") r.push({
						data: $1,
						params: { "_": p.slice(7) }
					});
				}
			}
		}
		return r.reverse();
	};
})();
var foldedMatcher = sensitiveMatcher;
var decodeRoutePath = function decodeRoutePath(path) {
	if (!path.includes("%")) return path;
	const queryIndex = path.indexOf("?");
	const pathname = queryIndex === -1 ? path : path.slice(0, queryIndex);
	try {
		return queryIndex === -1 ? decodeURI(pathname) : decodeURI(pathname) + path.slice(queryIndex);
	} catch {
		return path;
	}
};
var normalizePath = (path, fold) => {
	if (typeof path !== "string") return path;
	const decoded = decodeRoutePath(path);
	return fold ? decoded.toLowerCase() : decoded;
};
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froute_rules_default = (path) => virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.sensitive ? defu({}, ...sensitiveMatcher("", normalizePath(path, false)).map((r) => r.data).reverse()) : defu({}, ...foldedMatcher("", normalizePath(path, true)).map((r) => r.data).reverse());
//#endregion
//#region node_modules/nuxt/dist/app/composables/manifest.js
var routeRulesMatcher$1 = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froute_rules_default;
function getRouteRules(arg) {
	const path = typeof arg === "string" ? arg : arg.path;
	try {
		return routeRulesMatcher$1(path);
	} catch (e) {
		manifestDiagnostics.NUXT_E5003({
			path,
			cause: e
		});
		return {};
	}
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/payload.js
/**
* This is an experimental function for configuring passing rich data from server -> client.
* @since 3.4.0
*/
function definePayloadReducer(name, reduce) {
	useNuxtApp().ssrContext["~payloadReducers"][name] = reduce;
}
//#endregion
//#region node_modules/@pinia/nuxt/dist/runtime/payload-plugin.js
var payloadPlugin = definePayloadPlugin(() => {
	definePayloadReducer("skipHydrate", (data) => !shouldHydrate(data) && 1);
});
/** client-end **/
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fapp_config_default = /*@__PURE__*/ defuFn({
	"nuxt": {},
	"icon": {
		"provider": "server",
		"class": "",
		"aliases": {},
		"iconifyApiEndpoint": "https://api.iconify.design",
		"localApiEndpoint": "/api/_nuxt_icon",
		"fallbackToApi": true,
		"cssSelectorPrefix": "i-",
		"cssWherePseudo": true,
		"mode": "css",
		"attrs": { "aria-hidden": true },
		"collections": [
			"academicons",
			"akar-icons",
			"ant-design",
			"arcticons",
			"basil",
			"bi",
			"bitcoin-icons",
			"bpmn",
			"brandico",
			"bx",
			"bxl",
			"bxs",
			"bytesize",
			"carbon",
			"catppuccin",
			"cbi",
			"charm",
			"ci",
			"cib",
			"cif",
			"cil",
			"circle-flags",
			"circum",
			"clarity",
			"codex",
			"codicon",
			"covid",
			"cryptocurrency",
			"cryptocurrency-color",
			"cuida",
			"dashicons",
			"devicon",
			"devicon-plain",
			"dinkie-icons",
			"duo-icons",
			"ei",
			"el",
			"emojione",
			"emojione-monotone",
			"emojione-v1",
			"entypo",
			"entypo-social",
			"eos-icons",
			"ep",
			"et",
			"eva",
			"f7",
			"fa",
			"fa-brands",
			"fa-regular",
			"fa-solid",
			"fa6-brands",
			"fa6-regular",
			"fa6-solid",
			"fa7-brands",
			"fa7-regular",
			"fa7-solid",
			"fad",
			"famicons",
			"fe",
			"feather",
			"file-icons",
			"flag",
			"flagpack",
			"flat-color-icons",
			"flat-ui",
			"flowbite",
			"fluent",
			"fluent-color",
			"fluent-emoji",
			"fluent-emoji-flat",
			"fluent-emoji-high-contrast",
			"fluent-mdl2",
			"fontelico",
			"fontisto",
			"formkit",
			"foundation",
			"fxemoji",
			"gala",
			"game-icons",
			"garden",
			"geo",
			"gg",
			"gis",
			"gravity-ui",
			"gridicons",
			"grommet-icons",
			"guidance",
			"healthicons",
			"heroicons",
			"heroicons-outline",
			"heroicons-solid",
			"hugeicons",
			"humbleicons",
			"ic",
			"icomoon-free",
			"icon-park",
			"icon-park-outline",
			"icon-park-solid",
			"icon-park-twotone",
			"iconamoon",
			"iconoir",
			"icons8",
			"il",
			"ion",
			"iwwa",
			"ix",
			"jam",
			"la",
			"lets-icons",
			"line-md",
			"lineicons",
			"logos",
			"ls",
			"lsicon",
			"lucide",
			"lucide-lab",
			"mage",
			"majesticons",
			"maki",
			"map",
			"marketeq",
			"material-icon-theme",
			"material-symbols",
			"material-symbols-light",
			"mdi",
			"mdi-light",
			"medical-icon",
			"memory",
			"meteocons",
			"meteor-icons",
			"mi",
			"mingcute",
			"mono-icons",
			"mynaui",
			"nimbus",
			"nonicons",
			"noto",
			"noto-v1",
			"nrk",
			"octicon",
			"oi",
			"ooui",
			"openmoji",
			"oui",
			"pajamas",
			"pepicons",
			"pepicons-pencil",
			"pepicons-pop",
			"pepicons-print",
			"ph",
			"picon",
			"pixel",
			"pixelarticons",
			"prime",
			"proicons",
			"ps",
			"qlementine-icons",
			"quill",
			"radix-icons",
			"raphael",
			"ri",
			"rivet-icons",
			"roentgen",
			"si",
			"si-glyph",
			"sidekickicons",
			"simple-icons",
			"simple-line-icons",
			"skill-icons",
			"solar",
			"stash",
			"streamline",
			"streamline-block",
			"streamline-color",
			"streamline-cyber",
			"streamline-cyber-color",
			"streamline-emojis",
			"streamline-flex",
			"streamline-flex-color",
			"streamline-freehand",
			"streamline-freehand-color",
			"streamline-kameleon-color",
			"streamline-logos",
			"streamline-pixel",
			"streamline-plump",
			"streamline-plump-color",
			"streamline-sharp",
			"streamline-sharp-color",
			"streamline-stickies-color",
			"streamline-ultimate",
			"streamline-ultimate-color",
			"subway",
			"svg-spinners",
			"system-uicons",
			"tabler",
			"tdesign",
			"teenyicons",
			"temaki",
			"token",
			"token-branded",
			"topcoat",
			"twemoji",
			"typcn",
			"uil",
			"uim",
			"uis",
			"uit",
			"uiw",
			"unjs",
			"vaadin",
			"vs",
			"vscode-icons",
			"websymbol",
			"weui",
			"whh",
			"wi",
			"wpf",
			"zmdi",
			"zondicons"
		],
		"fetchTimeout": 1500
	}
});
//#endregion
//#region node_modules/nuxt/dist/app/config.js
function useAppConfig() {
	const nuxtApp = useNuxtApp();
	nuxtApp._appConfig ||= klona(virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fapp_config_default);
	return nuxtApp._appConfig;
}
//#endregion
//#region node_modules/nuxt/dist/app/utils/hash.js
/**
* Hash an arbitrary value into a short, stable string key.
*
* Values are serialized to a canonical, locale-independent representation
* (equal structures hash equally regardless of key order or runtime locale),
* then digested with a fast non-cryptographic hash. This is what `useFetch` and
* `useAsyncData` use internally to derive their cache keys, so it is safe to use
* for the same purpose in your own code.
*
* The digest is non-cryptographic and must not be used for integrity checks.
*
* @since 4.5.0
*/
function hashKey(value) {
	return fnv1a64Base36(identify(value));
}
//#endregion
//#region node_modules/nuxt/dist/app/utils/debounce-tick.js
/**
* Debounce an async function so that repeated calls within the same tick are
* collapsed into a single call (plus a trailing call if arguments arrived
* while the debounced call was still pending).
*
* Adapted from https://github.com/unjs/perfect-debounce with the timeout
* replaced by Vue's post-flush callback queue.
*/
function debounceTick(fn, options = {}) {
	let leadingValue;
	let active = false;
	let resolveList = [];
	let currentPromise;
	let trailingArgs;
	const applyFn = (_this, args) => {
		const promise = _applyPromised(fn, _this, args);
		currentPromise = promise;
		promise.finally(() => {
			currentPromise = void 0;
			if (trailingArgs && !active) {
				const args = trailingArgs;
				trailingArgs = void 0;
				applyFn(_this, args);
			}
		});
		return promise;
	};
	return function(...args) {
		trailingArgs = args;
		if (currentPromise) return currentPromise;
		return new Promise((resolve) => {
			const shouldCallNow = options.leading && !active;
			if (!active) {
				active = true;
				queuePostFlushCb(() => {
					active = false;
					const flushArgs = trailingArgs ?? args;
					trailingArgs = void 0;
					const promise = options.leading ? leadingValue : applyFn(this, flushArgs);
					for (const _resolve of resolveList) _resolve(promise);
					resolveList = [];
				});
			}
			if (shouldCallNow) {
				leadingValue = applyFn(this, args);
				resolve(leadingValue);
			} else resolveList.push(resolve);
		});
	};
}
async function _applyPromised(fn, _this, args) {
	return await fn.apply(_this, args);
}
//#endregion
//#region node_modules/nuxt/dist/app/components/server-placeholder.js
var ServerPlaceholder = defineComponent({
	name: "ServerPlaceholder",
	render() {
		return createElementBlock("div");
	}
});
//#endregion
//#region node_modules/nuxt/dist/app/components/client-only.js
var clientOnlySymbol = Symbol.for("nuxt:client-only");
var ClientOnly = defineComponent({
	name: "ClientOnly",
	inheritAttrs: false,
	props: [
		"fallback",
		"placeholder",
		"placeholderTag",
		"fallbackTag"
	],
	setup(props, { slots, attrs }) {
		const mounted = shallowRef(false);
		const vm = getCurrentInstance();
		if (vm) vm._nuxtClientOnly = true;
		provide(clientOnlySymbol, true);
		return () => {
			if (mounted.value) {
				const vnodes = slots.default?.();
				if (vnodes && vnodes.length === 1) return [cloneVNode(vnodes[0], attrs)];
				return vnodes;
			}
			const slot = slots.fallback || slots.placeholder;
			if (slot) return h(slot);
			const fallbackStr = props.fallback || props.placeholder || "";
			const fallbackTag = sanitizeTag(props.fallbackTag || props.placeholderTag, "span");
			return createElementBlock(fallbackTag, attrs, fallbackStr);
		};
	}
});
//#endregion
//#region node_modules/nuxt/dist/compiler/runtime/index.js
/**
* Define a factory for a function that should be registered for automatic key injection.
* @since 4.2.0
* @param factory
*/
function defineKeyedFunctionFactory(factory) {
	const placeholder = function() {
		throw appDiagnostics.NUXT_E1007({ name: factory.name });
	};
	return Object.defineProperty(placeholder, "__nuxt_factory", {
		enumerable: false,
		get: () => factory.factory
	});
}
//#endregion
//#region node_modules/nuxt/dist/app/diagnostics/data.js
/**
* E3xxx
* Data fetching (useFetch / useAsyncData) runtime diagnostics.
*/
var dataDiagnostics = /* #__PURE__ */ defineProdDiagnostics({
	docsBase,
	reporters: prodReporters
});
//#endregion
//#region node_modules/nuxt/dist/app/composables/asyncData.js
var createUseAsyncData = defineKeyedFunctionFactory({
	name: "createUseAsyncData",
	factory(options = {}) {
		function useAsyncData(...args) {
			const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
			if (_isAutoKeyNeeded(args[0], args[1])) args.unshift(autoKey);
			let [_key, _handler, opts = {}] = args;
			const key = isRef(_key) || typeof _key === "function" ? computed(() => toValue(_key)) : { value: _key };
			if (!key.value || typeof key.value !== "string") throw dataDiagnostics.NUXT_E3008();
			if (typeof _handler !== "function") throw dataDiagnostics.NUXT_E3009();
			const shouldFactoryOptionsOverride = typeof options === "function";
			const nuxtApp = useNuxtApp();
			const factoryOptions = shouldFactoryOptionsOverride ? options(opts) : options;
			if (!shouldFactoryOptionsOverride) for (const key in factoryOptions) {
				if (factoryOptions[key] === void 0) continue;
				if (opts[key] !== void 0) continue;
				opts[key] = factoryOptions[key];
			}
			opts.server ??= true;
			opts.default ??= getDefault;
			opts.getCachedData ??= getDefaultCachedData;
			opts.lazy ??= false;
			opts.immediate ??= true;
			opts.deep ??= asyncDataDefaults.deep;
			opts.dedupe ??= "cancel";
			opts.enabled ??= true;
			if (shouldFactoryOptionsOverride) for (const key in factoryOptions) {
				if (factoryOptions[key] === void 0) continue;
				opts[key] = factoryOptions[key];
			}
			nuxtApp._asyncData[key.value];
			function createInitialFetch() {
				const initialFetchOptions = {
					cause: "initial",
					dedupe: opts.dedupe
				};
				const existing = nuxtApp._asyncData[key.value];
				if (!existing?._init) {
					initialFetchOptions.cachedData = opts.getCachedData(key.value, nuxtApp, { cause: "initial" });
					nuxtApp._asyncData[key.value] = buildAsyncData(nuxtApp, key.value, _handler, opts, initialFetchOptions.cachedData);
					nuxtApp._asyncData[key.value]._initialCachedData = initialFetchOptions.cachedData;
				} else if (nuxtApp._asyncDataPromises[key.value]) initialFetchOptions.cachedData = existing._initialCachedData;
				return () => nuxtApp._asyncData[key.value].execute(initialFetchOptions);
			}
			const initialFetch = createInitialFetch();
			const asyncData = nuxtApp._asyncData[key.value];
			asyncData._deps++;
			if (opts.server !== false && nuxtApp.payload.serverRendered && opts.immediate) {
				const promise = initialFetch();
				if (getCurrentInstance()) onServerPrefetch(() => promise);
				else nuxtApp.hook("app:created", async () => {
					await promise;
				});
			}
			const asyncReturn = {
				data: writableComputedRef(() => nuxtApp._asyncData[key.value]?.data),
				pending: writableComputedRef(() => nuxtApp._asyncData[key.value]?.pending),
				status: writableComputedRef(() => nuxtApp._asyncData[key.value]?.status),
				error: writableComputedRef(() => nuxtApp._asyncData[key.value]?.error),
				refresh: (...args) => {
					if (!nuxtApp._asyncData[key.value]?._init) return createInitialFetch()();
					return nuxtApp._asyncData[key.value].execute(...args);
				},
				execute: (...args) => asyncReturn.refresh(...args),
				clear: () => {
					const entry = nuxtApp._asyncData[key.value];
					if (entry?._abortController) try {
						entry._abortController.abort(new DOMException("AsyncData aborted by user.", "AbortError"));
					} finally {
						entry._abortController = void 0;
					}
					clearNuxtDataByKey(nuxtApp, key.value);
				}
			};
			const asyncDataPromise = Promise.resolve(nuxtApp._asyncDataPromises[key.value]).then(() => asyncReturn);
			Object.assign(asyncDataPromise, asyncReturn);
			Object.defineProperties(asyncDataPromise, {
				then: {
					enumerable: true,
					value: asyncDataPromise.then.bind(asyncDataPromise)
				},
				catch: {
					enumerable: true,
					value: asyncDataPromise.catch.bind(asyncDataPromise)
				},
				finally: {
					enumerable: true,
					value: asyncDataPromise.finally.bind(asyncDataPromise)
				}
			});
			return asyncDataPromise;
		}
		return useAsyncData;
	}
});
var useAsyncData = createUseAsyncData.__nuxt_factory();
createUseAsyncData.__nuxt_factory({
	lazy: true,
	_functionName: "useLazyAsyncData"
});
function writableComputedRef(getter) {
	return computed({
		get() {
			return getter()?.value;
		},
		set(value) {
			const ref = getter();
			if (ref) ref.value = value;
		}
	});
}
function _isAutoKeyNeeded(keyOrFetcher, fetcher) {
	if (typeof keyOrFetcher === "string") return false;
	if (typeof keyOrFetcher === "object" && keyOrFetcher !== null) return false;
	if (typeof keyOrFetcher === "function" && typeof fetcher === "function") return false;
	return true;
}
function clearNuxtDataByKey(nuxtApp, key) {
	delete nuxtApp.payload.data[key];
	delete nuxtApp.payload._errors[key];
	if (nuxtApp._asyncData[key]) {
		nuxtApp._asyncData[key].data.value = unref(nuxtApp._asyncData[key]._default());
		nuxtApp._asyncData[key].error.value = void 0;
		nuxtApp._asyncData[key].status.value = "idle";
		nuxtApp._asyncData[key]._initialCachedData = void 0;
	}
	delete nuxtApp._asyncDataPromises[key];
}
function pick(obj, keys) {
	const newObj = {};
	for (const key of keys) newObj[key] = obj[key];
	return newObj;
}
function buildAsyncData(nuxtApp, key, _handler, options, initialCachedData) {
	nuxtApp.payload._errors[key] ??= void 0;
	const hasCustomGetCachedData = options.getCachedData !== getDefaultCachedData;
	const handler = _handler ;
	const _ref = options.deep ? ref : shallowRef;
	const hasCachedData = initialCachedData !== void 0;
	const unsubRefreshAsyncData = nuxtApp.hook("app:data:refresh", async (keys) => {
		if (!keys || keys.includes(key)) await asyncData.execute({ cause: "refresh:hook" });
	});
	const asyncData = {
		data: _ref(hasCachedData ? initialCachedData : options.default()),
		pending: computed(() => asyncData.status.value === "pending"),
		error: toRef(nuxtApp.payload._errors, key),
		status: shallowRef("idle"),
		execute: (...args) => {
			const [_opts, newValue = void 0] = args;
			const opts = _opts && newValue === void 0 && typeof _opts === "object" ? _opts : {};
			if (nuxtApp._asyncDataPromises[key]) {
				if ((opts.dedupe ?? options.dedupe) === "defer") return nuxtApp._asyncDataPromises[key];
			}
			{
				const cachedData = "cachedData" in opts ? opts.cachedData : options.getCachedData(key, nuxtApp, { cause: opts.cause ?? "refresh:manual" });
				if (cachedData !== void 0) {
					nuxtApp.payload.data[key] = asyncData.data.value = cachedData;
					asyncData.error.value = void 0;
					asyncData.status.value = "success";
					return Promise.resolve(cachedData);
				}
			}
			if (toValue(options.enabled) === false) return Promise.resolve(asyncData.data.value);
			if (asyncData._abortController) asyncData._abortController.abort(new DOMException("AsyncData request cancelled by deduplication", "AbortError"));
			asyncData._abortController = new AbortController();
			asyncData.status.value = "pending";
			const cleanupController = new AbortController();
			const promise = new Promise((resolve, reject) => {
				try {
					const timeout = opts.timeout ?? options.timeout;
					const mergedSignal = mergeAbortSignals([asyncData._abortController?.signal, opts?.signal], cleanupController.signal, timeout);
					if (mergedSignal.aborted) {
						const reason = mergedSignal.reason;
						reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
						return;
					}
					mergedSignal.addEventListener("abort", () => {
						const reason = mergedSignal.reason;
						reject(reason instanceof Error ? reason : new DOMException(String(reason ?? "Aborted"), "AbortError"));
					}, {
						once: true,
						signal: cleanupController.signal
					});
					return Promise.resolve(handler(nuxtApp, { signal: mergedSignal })).then(resolve, reject);
				} catch (err) {
					reject(err);
				}
			}).then(async (_result) => {
				if (nuxtApp._asyncDataPromises[key] !== promise) return;
				let result = _result;
				if (options.transform) result = await options.transform(_result);
				if (options.pick) result = pick(result, options.pick);
				nuxtApp.payload.data[key] = result;
				asyncData.data.value = result;
				asyncData.error.value = void 0;
				asyncData.status.value = "success";
			}).catch((error) => {
				if (nuxtApp._asyncDataPromises[key] !== promise) return nuxtApp._asyncDataPromises[key];
				if (asyncData._abortController?.signal.aborted) return nuxtApp._asyncDataPromises[key];
				if (typeof DOMException !== "undefined" && error instanceof DOMException && error.name === "AbortError") {
					asyncData.status.value = "idle";
					return nuxtApp._asyncDataPromises[key];
				}
				asyncData.error.value = createError$1(error);
				asyncData.data.value = unref(options.default());
				asyncData.status.value = "error";
			}).finally(() => {
				cleanupController.abort();
				if (nuxtApp._asyncDataPromises[key] === promise) delete nuxtApp._asyncDataPromises[key];
			});
			nuxtApp._asyncDataPromises[key] = promise;
			return nuxtApp._asyncDataPromises[key];
		},
		_execute: debounceTick((...args) => asyncData.execute(...args)),
		_default: options.default,
		_deps: 0,
		_init: true,
		_hash: void 0,
		_off: () => {
			unsubRefreshAsyncData();
			if (nuxtApp._asyncData[key]?._init) nuxtApp._asyncData[key]._init = false;
			if (nuxtApp._asyncDataPromises[key]) {
				asyncData._abortController?.abort(new DOMException("AsyncData request cancelled by unmount", "AbortError"));
				delete nuxtApp._asyncDataPromises[key];
				if (asyncData.status.value === "pending") asyncData.status.value = "idle";
			}
			if (!hasCustomGetCachedData) nextTick(() => {
				if (!nuxtApp._asyncData[key]?._init) {
					clearNuxtDataByKey(nuxtApp, key);
					asyncData.execute = () => Promise.resolve();
				}
			});
		}
	};
	return asyncData;
}
var getDefault = () => void 0;
var getDefaultCachedData = (key, nuxtApp, ctx) => {
	if (nuxtApp.isHydrating) return nuxtApp.payload.data[key];
	if (ctx.cause !== "refresh:manual" && ctx.cause !== "refresh:hook") return nuxtApp.static.data[key];
};
function mergeAbortSignals(signals, cleanupSignal, timeout) {
	const list = signals.filter((s) => !!s);
	if (typeof timeout === "number" && timeout >= 0) {
		const timeoutSignal = AbortSignal.timeout?.(timeout);
		if (timeoutSignal) list.push(timeoutSignal);
	}
	if (AbortSignal.any) return AbortSignal.any(list);
	const controller = new AbortController();
	for (const sig of list) if (sig.aborted) {
		const reason = sig.reason ?? new DOMException("Aborted", "AbortError");
		try {
			controller.abort(reason);
		} catch {
			controller.abort();
		}
		return controller.signal;
	}
	const onAbort = () => {
		const reason = list.find((s) => s.aborted)?.reason ?? new DOMException("Aborted", "AbortError");
		try {
			controller.abort(reason);
		} catch {
			controller.abort();
		}
	};
	for (const sig of list) sig.addEventListener?.("abort", onAbort, {
		once: true,
		signal: cleanupSignal
	});
	return controller.signal;
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/state.js
var useStateKeyPrefix = "$s";
function useState(...args) {
	const autoKey = typeof args[args.length - 1] === "string" ? args.pop() : void 0;
	if (typeof args[0] !== "string") args.unshift(autoKey);
	const [_key, init] = args;
	if (!_key || typeof _key !== "string") throw stateDiagnostics.NUXT_E7009({ key: _key });
	if (init !== void 0 && typeof init !== "function") throw stateDiagnostics.NUXT_E7007({ type: typeof init });
	const key = useStateKeyPrefix + _key;
	const nuxtApp = useNuxtApp();
	const state = toRef(nuxtApp.payload.state, key);
	if (init) nuxtApp._state[key] ??= { _default: init };
	if (state.value === void 0 && init) {
		const initialValue = init();
		if (isRef(initialValue)) {
			nuxtApp.payload.state[key] = initialValue;
			return initialValue;
		}
		state.value = initialValue;
	}
	return state;
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/ssr.js
var $fetch$1$1 = $fetch$2;
/** @since 3.0.0 */
function useRequestEvent(nuxtApp) {
	nuxtApp ||= useNuxtApp();
	return nuxtApp.ssrContext?.event;
}
/** @since 3.2.0 */
function useRequestFetch() {
	return useRequestEvent()?.$fetch || $fetch$1$1;
}
//#endregion
//#region node_modules/nuxt/dist/app/composables/fetch.js
var $fetch$1 = $fetch$2;
var MAYBE_REF_OR_GETTER_OPTION_KEYS = [
	"method",
	"baseURL",
	"query",
	"params",
	"body",
	"headers"
];
function generateOptionSegments(opts) {
	const segments = [toValue(opts.method)?.toUpperCase() || "GET", toValue(opts.baseURL)];
	for (const _obj of [opts.query || opts.params]) {
		const obj = toValue(_obj);
		if (!obj) continue;
		const unwrapped = {};
		for (const [key, value] of Object.entries(obj)) unwrapped[toValue(key)] = toValue(value);
		segments.push(unwrapped);
	}
	if (opts.body) {
		const value = toValue(opts.body);
		if (!value) segments.push(hashKey(value));
		else if (value instanceof ArrayBuffer) segments.push(hashKey(Object.fromEntries([...new Uint8Array(value).entries()].map(([k, v]) => [k, v.toString()]))));
		else if (value instanceof FormData) {
			const entries = [];
			for (const entry of value.entries()) {
				const [key, val] = entry;
				entries.push([key, val instanceof File ? `${val.name}:${val.size}:${val.lastModified}` : val]);
			}
			segments.push(hashKey(entries));
		} else if (isPlainObject(value)) segments.push(hashKey(reactive(value)));
		else try {
			segments.push(hashKey(value));
		} catch {
			dataDiagnostics.NUXT_E3002({ cause: value });
		}
	}
	return segments;
}
/**
* A factory function to create a custom `useFetch` composable with pre-defined default options.
* @since 4.2.0
*/
var createUseFetch = defineKeyedFunctionFactory({
	name: "createUseFetch",
	factory(options = {}) {
		function useFetch(request, arg1, arg2) {
			const [opts = {}, autoKey] = typeof arg1 === "string" ? [{}, arg1] : [arg1, arg2];
			const factoryOptions = typeof options === "function" ? options(opts) : options;
			const { server, lazy, default: defaultFn, transform, pick, watch: watchSources, immediate, getCachedData, deep, dedupe, timeout, enabled, ...fetchOptions } = {
				...typeof options === "function" ? {} : factoryOptions,
				...opts,
				...typeof options === "function" ? factoryOptions : {}
			};
			const _request = computed(() => toValue(request));
			const key = computed(() => toValue(fetchOptions.key) || "$f" + hashKey([
				autoKey,
				typeof _request.value === "string" ? _request.value : "",
				...generateOptionSegments(fetchOptions)
			]));
			if (!fetchOptions.baseURL && typeof _request.value === "string" && _request.value[0] === "/" && _request.value[1] === "/") throw dataDiagnostics.NUXT_E3001({ url: _request.value });
			const _fetchOptions = reactive({
				...fetchDefaults,
				...fetchOptions,
				cache: typeof fetchOptions.cache === "boolean" ? void 0 : fetchOptions.cache
			});
			const _asyncDataOptions = {
				server,
				lazy,
				default: defaultFn,
				transform,
				pick,
				immediate,
				getCachedData,
				deep,
				dedupe,
				timeout,
				enabled,
				watch: watchSources === false ? [] : [...watchSources || [], _fetchOptions]
			};
			if (watchSources === false) _asyncDataOptions._keyTriggersExecute = false;
			return useAsyncData(key, (_, { signal }) => {
				let _$fetch = fetchOptions.$fetch || $fetch$1;
				if (!fetchOptions.$fetch) {
					if (typeof _request.value === "string" && _request.value[0] === "/" && (!toValue(fetchOptions.baseURL) || toValue(fetchOptions.baseURL)[0] === "/")) _$fetch = useRequestFetch();
				}
				const resolvedOptions = {
					signal,
					..._fetchOptions
				};
				for (const key of MAYBE_REF_OR_GETTER_OPTION_KEYS) if (typeof resolvedOptions[key] === "function") resolvedOptions[key] = toValue(resolvedOptions[key]);
				return _$fetch(_request.value, resolvedOptions);
			}, _asyncDataOptions);
		}
		return useFetch;
	}
});
createUseFetch.__nuxt_factory();
createUseFetch.__nuxt_factory({
	lazy: true,
	_functionName: "useLazyFetch"
});
//#endregion
//#region node_modules/nuxt/dist/app/composables/cookie.js
function parseCookieValue(value) {
	if (value === "undefined") return;
	try {
		const parsed = JSON.parse(value);
		if (typeof parsed === "number" && String(parsed) !== value) return value;
		return parsed;
	} catch {
		return value;
	}
}
var CookieDefaults = {
	path: "/",
	watch: true,
	decode: (val) => val ? parseCookieValue(decodeURIComponent(val)) : val,
	encode: (val) => {
		if (typeof val !== "string" || val === "undefined") return encodeURIComponent(JSON.stringify(val));
		try {
			if (typeof JSON.parse(val) !== "string") return encodeURIComponent(JSON.stringify(val));
		} catch {}
		return encodeURIComponent(val);
	},
	refresh: false
};
function useCookie(name, _opts) {
	const opts = {
		...CookieDefaults,
		..._opts
	};
	opts.filter ??= (key) => key === name;
	const cookies = readRawCookies(opts) || {};
	let delay;
	if (opts.maxAge !== void 0) delay = opts.maxAge * 1e3;
	else if (opts.expires) delay = opts.expires.getTime() - Date.now();
	const cookie = cookieServerRef(name, klona(delay !== void 0 && delay <= 0 ? void 0 : cookies[name] ?? opts.default?.()));
	{
		const nuxtApp = useNuxtApp();
		const writeFinalCookieValue = () => {
			const valueIsSame = isEqual(cookie.value, cookies[name]);
			if (opts.readonly || valueIsSame && !opts.refresh) return;
			nuxtApp._cookiesChanged ||= {};
			if (valueIsSame && opts.refresh && !nuxtApp._cookiesChanged[name]) return;
			nuxtApp._cookies ||= {};
			if (name in nuxtApp._cookies) {
				if (isEqual(cookie.value, nuxtApp._cookies[name])) return;
			}
			nuxtApp._cookies[name] = cookie.value;
			const encoded = cookie.value === null || cookie.value === void 0 ? void 0 : opts.encode(cookie.value);
			writeServerCookie(useRequestEvent(nuxtApp), name, encoded, opts);
		};
		const unhook = nuxtApp.hooks.hookOnce("app:rendered", writeFinalCookieValue);
		nuxtApp.hooks.hookOnce("app:error", () => {
			unhook();
			return writeFinalCookieValue();
		});
	}
	return cookie;
}
function readRawCookies(opts = {}) {
	return parse(getRequestHeader(useRequestEvent(), "cookie") || "", opts);
}
var identityEncode = (val) => val;
function toSerializeOptions(opts) {
	const { encode: _encode, decode: _decode, ...rest } = opts;
	return {
		...rest,
		encode: identityEncode
	};
}
function writeServerCookie(event, name, value, opts = {}) {
	if (event) {
		const serializeOpts = toSerializeOptions(opts);
		if (value !== void 0) return setCookie(event, name, value, serializeOpts);
		if (getCookie(event, name) !== void 0) return deleteCookie(event, name, serializeOpts);
	}
}
/**
* Custom ref that tracks explicit cookie writes on the server.
*
* This is required for the `refresh` option to ensure the cookie is
* re-written on SSR even when the value remains unchanged.
*/
function cookieServerRef(name, value) {
	const internalRef = ref(value);
	const nuxtApp = useNuxtApp();
	return customRef((track, trigger) => {
		return {
			get() {
				track();
				return internalRef.value;
			},
			set(newValue) {
				nuxtApp._cookiesChanged ||= {};
				nuxtApp._cookiesChanged[name] = true;
				internalRef.value = newValue;
				trigger();
			}
		};
	});
}
//#endregion
//#region node_modules/nuxt/dist/app/components/nuxt-link.js
var firstNonUndefined = (...args) => args.find((arg) => arg !== void 0);
/**
* Reject URL strings that would resolve to a script-capable protocol when used as the
* `href` of an anchor element. Returns the value unchanged when safe, or `null`.
*
* The denylist is delegated to `ufo`'s `isScriptProtocol` so it stays in sync with the
* check used by `navigateTo` (currently `javascript:`, `data:`, `vbscript:`, `blob:`).
* ASCII whitespace and control characters are stripped first because browser URL
* parsers tolerate them before the scheme, and `view-source:` is peeled recursively
* because Chromium resolves it transparently to the inner URL.
*/
function sanitizeExternalHref(value) {
	let candidate = value.replace(/[\u0000-\u001F\s]+/g, "");
	while (candidate.toLowerCase().startsWith("view-source:")) candidate = candidate.slice(12);
	const colon = candidate.indexOf(":");
	if (colon > 0 && isScriptProtocol(candidate.slice(0, colon + 1))) return null;
	return value;
}
/* @__NO_SIDE_EFFECTS__ */
function defineNuxtLink(options) {
	const componentName = options.componentName || "NuxtLink";
	function isHashLinkWithoutHashMode(link) {
		return typeof link === "string" && link.startsWith("#");
	}
	function resolveTrailingSlashBehavior(to, resolve, trailingSlash) {
		const effectiveTrailingSlash = trailingSlash ?? options.trailingSlash;
		if (!to || effectiveTrailingSlash !== "append" && effectiveTrailingSlash !== "remove") return to;
		if (typeof to === "string") return applyTrailingSlashBehavior(to, effectiveTrailingSlash);
		const path = "path" in to && to.path !== void 0 ? to.path : resolve(to).path;
		return {
			...to,
			name: void 0,
			path: applyTrailingSlashBehavior(path, effectiveTrailingSlash)
		};
	}
	function useNuxtLink(props) {
		const router = useRouter();
		const config = /* @__PURE__ */ useRuntimeConfig();
		const hasTarget = computed(() => !!unref(props.target) && unref(props.target) !== "_self");
		const isAbsoluteUrl = computed(() => {
			const path = unref(props.to) || unref(props.href) || "";
			return typeof path === "string" && hasProtocol(path, { acceptRelative: true });
		});
		const builtinRouterLink = resolveComponent("RouterLink");
		const useBuiltinLink = builtinRouterLink && typeof builtinRouterLink !== "string" ? builtinRouterLink.useLink : void 0;
		const isExternal = computed(() => {
			if (unref(props.external)) return true;
			const path = unref(props.to) || unref(props.href) || "";
			if (typeof path === "object") return false;
			return path === "" || isAbsoluteUrl.value;
		});
		const to = computed(() => {
			const path = unref(props.to) || unref(props.href) || "";
			if (isExternal.value) return path;
			return resolveTrailingSlashBehavior(path, router.resolve, unref(props.trailingSlash));
		});
		const link = isExternal.value ? void 0 : useBuiltinLink?.({
			...props,
			to,
			viewTransition: unref(props.viewTransition)
		});
		const href = computed(() => {
			const effectiveTrailingSlash = unref(props.trailingSlash) ?? options.trailingSlash;
			if (!to.value || isAbsoluteUrl.value || isHashLinkWithoutHashMode(to.value)) {
				const raw = to.value;
				return typeof raw === "string" ? sanitizeExternalHref(raw) : raw;
			}
			if (isExternal.value) {
				const path = typeof to.value === "object" && "path" in to.value ? resolveRouteObject(to.value) : to.value;
				const href = typeof path === "object" ? router.resolve(path).href : path;
				const safe = typeof href === "string" ? sanitizeExternalHref(href) : href;
				return safe === null ? null : applyTrailingSlashBehavior(safe, effectiveTrailingSlash);
			}
			if (typeof to.value === "object") return router.resolve(to.value)?.href ?? null;
			return applyTrailingSlashBehavior(joinURL(config.app.baseURL, to.value), effectiveTrailingSlash);
		});
		return {
			to,
			hasTarget,
			isAbsoluteUrl,
			isExternal,
			href,
			isActive: link?.isActive ?? computed(() => to.value === router.currentRoute.value.path),
			isExactActive: link?.isExactActive ?? computed(() => to.value === router.currentRoute.value.path),
			route: link?.route ?? computed(() => router.resolve(to.value)),
			async navigate(_e) {
				if (href.value === null) return;
				await navigateTo(href.value, {
					replace: unref(props.replace),
					external: isExternal.value || hasTarget.value
				});
			}
		};
	}
	return defineComponent({
		name: componentName,
		props: {
			to: {
				type: [String, Object],
				default: void 0,
				required: false
			},
			href: {
				type: [String, Object],
				default: void 0,
				required: false
			},
			target: {
				type: String,
				default: void 0,
				required: false
			},
			rel: {
				type: String,
				default: void 0,
				required: false
			},
			noRel: {
				type: Boolean,
				default: void 0,
				required: false
			},
			prefetch: {
				type: Boolean,
				default: void 0,
				required: false
			},
			prefetchOn: {
				type: [String, Object],
				default: void 0,
				required: false
			},
			noPrefetch: {
				type: Boolean,
				default: void 0,
				required: false
			},
			activeClass: {
				type: String,
				default: void 0,
				required: false
			},
			exactActiveClass: {
				type: String,
				default: void 0,
				required: false
			},
			prefetchedClass: {
				type: String,
				default: void 0,
				required: false
			},
			replace: {
				type: Boolean,
				default: void 0,
				required: false
			},
			ariaCurrentValue: {
				type: String,
				default: void 0,
				required: false
			},
			external: {
				type: Boolean,
				default: void 0,
				required: false
			},
			custom: {
				type: Boolean,
				default: void 0,
				required: false
			},
			trailingSlash: {
				type: String,
				default: void 0,
				required: false
			}
		},
		useLink: useNuxtLink,
		setup(props, { slots }) {
			const router = useRouter();
			const { to, href, navigate, isExternal, hasTarget, isAbsoluteUrl } = useNuxtLink(props);
			const prefetched = shallowRef(false);
			const el = void 0;
			const elRef = void 0;
			function shouldPrefetch(mode) {
				return false;
			}
			async function prefetch(nuxtApp = useNuxtApp()) {}
			return () => {
				const target = props.target || null;
				const rel = firstNonUndefined(props.noRel ? "" : props.rel, options.externalRelAttribute, isAbsoluteUrl.value || hasTarget.value ? "noopener noreferrer" : "") || null;
				const getCustomSlotProps = (routerLinkSlotProps) => ({
					href: href.value,
					navigate,
					get route() {
						if (!href.value) return;
						const url = new URL(href.value, "http://localhost");
						return {
							path: url.pathname,
							fullPath: url.pathname,
							get query() {
								return parseQuery(url.search);
							},
							hash: url.hash,
							params: {},
							name: void 0,
							matched: [],
							redirectedFrom: void 0,
							meta: {},
							href: href.value
						};
					},
					rel,
					target,
					isExternal: isExternal.value || hasTarget.value,
					isActive: false,
					isExactActive: false,
					...routerLinkSlotProps,
					prefetch,
					prefetched: prefetched.value,
					shouldPrefetch
				});
				if (!isExternal.value && !hasTarget.value && !isHashLinkWithoutHashMode(to.value)) {
					const routerLinkProps = {
						ref: elRef,
						to: to.value,
						activeClass: props.activeClass || options.activeClass,
						exactActiveClass: props.exactActiveClass || options.exactActiveClass,
						replace: props.replace,
						ariaCurrentValue: props.ariaCurrentValue,
						custom: props.custom
					};
					if (!props.custom) routerLinkProps.rel = props.rel || void 0;
					return h(resolveComponent("RouterLink"), routerLinkProps, props.custom && slots.default ? { default: (slotProps) => slots.default(getCustomSlotProps(slotProps)) } : slots.default);
				}
				if (props.custom) {
					if (!slots.default) return null;
					return slots.default(getCustomSlotProps());
				}
				return h("a", {
					ref: el,
					href: href.value || null,
					rel,
					target,
					onClick: async (event) => {
						if (isExternal.value || hasTarget.value) return;
						event.preventDefault();
						try {
							const encodedHref = encodeRoutePath(href.value ?? "");
							return await (props.replace ? router.replace(encodedHref) : router.push(encodedHref));
						} finally {}
					}
				}, slots.default?.());
			};
		}
	});
}
var NuxtLink = /* @__PURE__ */ defineNuxtLink(nuxtLinkDefaults);
function applyTrailingSlashBehavior(to, trailingSlash) {
	if (trailingSlash !== "append" && trailingSlash !== "remove") return to;
	const normalizeFn = trailingSlash === "append" ? withTrailingSlash : withoutTrailingSlash;
	if (hasProtocol(to) && !to.startsWith("http")) return to;
	return normalizeFn(to, true);
}
//#endregion
//#region node_modules/nuxt-site-config/dist/runtime/app/plugins/0.siteConfig.js
var _0_siteConfig_default = defineNuxtPlugin({
	name: "nuxt-site-config:init",
	enforce: "pre",
	async setup(nuxtApp) {
		const stack = useRequestEvent()?.context?.siteConfig;
		const state = useState("site-config");
		nuxtApp.hooks.hook("app:rendered", () => {
			state.value = stack?.get({
				debug: useRuntimeConfig()["nuxt-site-config"].debug,
				resolveRefs: true
			});
		});
		return { provide: { nuxtSiteConfig: stack } };
	}
});
//#endregion
//#region node_modules/nuxt/dist/head/runtime/island-head.js
/**
* No-op `head.push` until the returned `unfreeze` runs. Plugin/transformer
* augmentations on the same head are unaffected.
*/
function freezeHead(head) {
	const realPush = head.push;
	head.push = () => ({
		dispose: () => {},
		patch: () => {},
		_i: 0
	});
	return () => {
		head.push = realPush;
	};
}
//#endregion
//#region node_modules/nuxt/dist/head/runtime/plugins/unhead.server.js
var plugin$4 = defineNuxtPlugin({
	name: "nuxt:head",
	enforce: "pre",
	setup(nuxtApp) {
		const head = nuxtApp.ssrContext.head;
		if (nuxtApp.ssrContext.islandContext) {
			const unfreeze = freezeHead(head);
			nuxtApp.hooks.hookOnce("app:created", unfreeze);
		}
		nuxtApp.vueApp.use(head);
	}
});
//#endregion
//#region node_modules/nuxt/dist/pages/runtime/utils.js
var ROUTE_KEY_PARENTHESES_RE = /(:\w+)\([^)]+\)/g;
var ROUTE_KEY_SYMBOLS_RE = /(:\w+)[?+*]/g;
var ROUTE_KEY_NORMAL_RE = /:\w+/g;
var interpolatePath = (route, match) => {
	return match.path.replace(ROUTE_KEY_PARENTHESES_RE, "$1").replace(ROUTE_KEY_SYMBOLS_RE, "$1").replace(ROUTE_KEY_NORMAL_RE, (r) => route.params[r.slice(1)]?.toString() || "");
};
var generateRouteKey = (routeProps, override) => {
	const matchedRoute = routeProps.route.matched.find((m) => m.components?.default === routeProps.Component.type);
	const source = matchedRoute?.meta.key ?? (matchedRoute && interpolatePath(routeProps.route, matchedRoute));
	return typeof source === "function" ? source(routeProps.route) : source;
};
/** @since 3.9.0 */
function toArray(value) {
	return Array.isArray(value) ? value : [value];
}
Object.assign(Object.create(null), {});
var pageIslandRoutes = Object.assign(Object.create(null), {});
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fmiddleware.mjs
var globalMiddleware = [/* @__PURE__ */ defineNuxtRouteMiddleware(async (to) => {
	let __temp, __restore;
	if (!to.meta?.validate) return;
	const result = ([__temp, __restore] = executeAsync(() => Promise.resolve(to.meta.validate(to))), __temp = await __temp, __restore(), __temp);
	if (result === true) return;
	return createError$1({
		fatal: false,
		status: result && (result.status || result.statusCode) || 404,
		statusText: result && (result.statusText || result.statusMessage) || `Page Not Found: ${to.fullPath}`,
		data: { path: to.fullPath }
	});
}), /* @__PURE__ */ defineNuxtRouteMiddleware((to) => {})];
var namedMiddleware = { "admin-auth": () => import('../build/admin-auth-Dn4WD6Ez.mjs') };
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Froutes.mjs
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froutes_default = [
	{
		name: "admin-articles-id-preview",
		path: "/admin/articles/:id()/preview",
		meta: { "middleware": "admin-auth" },
		component: () => import('../build/preview-B0YwZ4c0.mjs')
	},
	{
		name: "admin-articles-id",
		path: "/admin/articles/:id()",
		meta: { "middleware": "admin-auth" },
		component: () => import('../build/_id_-DeR147_C.mjs')
	},
	{
		name: "admin-articles",
		path: "/admin/articles",
		meta: { "middleware": "admin-auth" },
		component: () => import('../build/articles-Dr9Sylrw.mjs')
	},
	{
		name: "admin-authenticated",
		path: "/admin/authenticated",
		component: () => import('../build/authenticated-DPCdLvgE.mjs')
	},
	{
		name: "admin-login",
		path: "/admin/login",
		component: () => import('../build/login-XteoiO2X.mjs')
	},
	{
		name: "admin-not-authenticated",
		path: "/admin/not-authenticated",
		component: () => import('../build/not-authenticated-Dwjx0hyW.mjs')
	},
	{
		name: "articles-slug",
		path: "/articles/:slug()",
		component: () => import('../build/_slug_-ytofFqys.mjs')
	},
	{
		name: "admin",
		path: "/admin",
		meta: { "middleware": "admin-auth" },
		component: () => import('../build/admin-CPIU7x-n.mjs')
	},
	{
		name: "articles",
		path: "/articles",
		component: () => import('../build/articles-Ce1rdzjW.mjs')
	},
	{
		name: "slug",
		path: "/:slug(.*)*",
		component: () => import('../build/_...slug_-BBzlcfRV.mjs')
	},
	{
		name: "index",
		path: "/",
		component: () => import('../build/pages-BPQ06HV2.mjs')
	}
];
//#endregion
//#region node_modules/nuxt/dist/pages/runtime/plugins/router.js
var plugin$3 = defineNuxtPlugin({
	name: "nuxt:router",
	enforce: "pre",
	async setup(nuxtApp) {
		let __temp, __restore;
		let routerBase = useRuntimeConfig().app.baseURL;
		const history = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.history?.(routerBase) ?? createMemoryHistory(routerBase);
		const routes = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.routes ? ([__temp, __restore] = executeAsync(() => virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.routes(virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froutes_default)), __temp = await __temp, __restore(), __temp) ?? virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froutes_default : virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Froutes_default;
		let startPosition;
		const router = createRouter({
			...virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default,
			scrollBehavior: (to, from, savedPosition) => {
				if (from === START_LOCATION) {
					startPosition = savedPosition;
					return;
				}
				if (virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.scrollBehavior) {
					router.options.scrollBehavior = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.scrollBehavior;
					if ("scrollRestoration" in (void 0).history) {
						const unsub = router.beforeEach(() => {
							unsub();
							(void 0).history.scrollRestoration = "manual";
						});
					}
					return virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.scrollBehavior(to, START_LOCATION, startPosition || savedPosition);
				}
			},
			history,
			routes
		});
		nuxtApp.vueApp.use(router);
		const previousRoute = shallowRef(router.currentRoute.value);
		router.afterEach((_to, from) => {
			previousRoute.value = from;
		});
		Object.defineProperty(nuxtApp.vueApp.config.globalProperties, "previousRoute", { get: () => previousRoute.value });
		const initialURL = nuxtApp.ssrContext.url;
		const _route = shallowRef(router.currentRoute.value);
		const syncCurrentRoute = () => {
			_route.value = router.currentRoute.value;
		};
		router.afterEach((to, from) => {
			const lastTo = to.matched.at(-1)?.components?.default;
			const lastFrom = from.matched.at(-1)?.components?.default;
			if (lastTo === lastFrom) {
				if (generateRouteKey({
					route: to,
					Component: { type: lastTo }
				}) === generateRouteKey({
					route: from,
					Component: { type: lastFrom }
				})) syncCurrentRoute();
				return;
			}
			if (to.matched.length < from.matched.length && to.matched.every((m, i) => m.components?.default === from.matched[i]?.components?.default)) syncCurrentRoute();
		});
		const route = { sync: syncCurrentRoute };
		for (const key in _route.value) Object.defineProperty(route, key, {
			get: () => _route.value[key],
			enumerable: true
		});
		nuxtApp._route = shallowReactive(route);
		nuxtApp._middleware ||= {
			global: [],
			named: {}
		};
		const error = /* @__PURE__ */ useError();
		const isServerPage = nuxtApp.ssrContext?.islandContext?.name?.startsWith("page_");
		if (!nuxtApp.ssrContext?.islandContext || isServerPage) router.afterEach(async (to, _from, failure) => {
			delete nuxtApp._processingMiddleware;
			delete nuxtApp._middlewareTo;
			if (failure) await nuxtApp.callHook("page:loading:end");
			if (failure?.type === 4) return;
			if (to.redirectedFrom && to.fullPath !== initialURL) await nuxtApp.runWithContext(() => navigateTo(to.fullPath || "/"));
		});
		try {
			[__temp, __restore] = executeAsync(() => router.push(initialURL)), __temp = await __temp, __restore();
			[__temp, __restore] = executeAsync(() => router.isReady()), await __temp, __restore();
		} catch (error) {
			[__temp, __restore] = executeAsync(() => _showErrorUnlessCrawler(nuxtApp, error)), await __temp, __restore();
		}
		const resolvedInitialRoute = router.currentRoute.value;
		syncCurrentRoute();
		if (nuxtApp.ssrContext?.islandContext && !isServerPage) return { provide: { router } };
		const initialLayout = nuxtApp.payload.state._layout;
		router.beforeEach(async (to, from) => {
			await nuxtApp.callHook("page:loading:start");
			to.meta = reactive(to.meta);
			if (nuxtApp.isHydrating && initialLayout && !isReadonly(to.meta.layout)) to.meta.layout = initialLayout;
			nuxtApp._processingMiddleware = true;
			nuxtApp._middlewareTo = to;
			if (!nuxtApp.ssrContext?.islandContext || isServerPage) {
				const middlewareEntries = /* @__PURE__ */ new Set([...globalMiddleware, ...nuxtApp._middleware.global]);
				for (const component of to.matched) {
					const componentMiddleware = component.meta.middleware;
					if (!componentMiddleware) continue;
					for (const entry of toArray(componentMiddleware)) middlewareEntries.add(entry);
				}
				const routeRules = getRouteRules({ path: to.path });
				if (routeRules.appMiddleware) for (const key in routeRules.appMiddleware) if (routeRules.appMiddleware[key]) middlewareEntries.add(key);
				else middlewareEntries.delete(key);
				for (const entry of middlewareEntries) {
					const middleware = typeof entry === "string" ? nuxtApp._middleware.named[entry] || await namedMiddleware[entry]?.().then((r) => r.default || r) : entry;
					if (!middleware) throw navigationDiagnostics.NUXT_E2004({
						entry: String(entry),
						validMiddleware: void 0
					});
					try {
						const result = await nuxtApp.runWithContext(() => middleware(to, from));
						if (result === false || result instanceof Error) {
							const error = result || createError$1({
								status: 404,
								statusText: `Page Not Found: ${initialURL}`
							});
							await nuxtApp.runWithContext(() => showError(error));
							return false;
						}
						if (result === true) continue;
						if (result === false) return result;
						if (result) {
							if (isNuxtError(result) && result.fatal) await nuxtApp.runWithContext(() => showError(result));
							return result;
						}
					} catch (err) {
						const error = createError$1(err);
						if (error.fatal) await nuxtApp.runWithContext(() => showError(error));
						return error;
					}
				}
			}
		});
		if (isServerPage) router.beforeResolve((to) => {
			const expected = pageIslandRoutes[nuxtApp.ssrContext.islandContext.name];
			const actual = to.matched.find((m) => (m.components?.default)?.__nuxt_island)?.components?.default;
			if (!expected || expected !== actual?.__nuxt_island) {
				nuxtApp.ssrContext["~renderResponse"] = {
					statusCode: 400,
					statusMessage: "Invalid island request path"
				};
				return false;
			}
		});
		router.onError(async () => {
			delete nuxtApp._processingMiddleware;
			delete nuxtApp._middlewareTo;
			await nuxtApp.callHook("page:loading:end");
		});
		router.afterEach((to) => {
			if (to.matched.length === 0 && !error.value) return nuxtApp.runWithContext(() => showError(createError$1({
				status: 404,
				fatal: false,
				statusText: `Page not found: ${to.fullPath}`,
				data: { path: to.fullPath }
			})));
		});
		nuxtApp.hooks.hookOnce("app:created", async () => {
			try {
				if ("name" in resolvedInitialRoute) resolvedInitialRoute.name = void 0;
				await router.replace({
					...resolvedInitialRoute,
					force: true
				});
				router.options.scrollBehavior = virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Frouter_options_default.scrollBehavior;
			} catch (error) {
				await _showErrorUnlessCrawler(nuxtApp, error);
			}
		});
		return { provide: { router } };
	}
});
//#endregion
//#region node_modules/nuxt/dist/app/plugins/revive-payload.server.js
var reducers = [
	["NuxtError", (data) => isNuxtError(data) && data.toJSON()],
	["EmptyShallowRef", (data) => isRef(data) && isShallow(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["EmptyRef", (data) => isRef(data) && !data.value && (typeof data.value === "bigint" ? "0n" : JSON.stringify(data.value) || "_")],
	["ShallowRef", (data) => isRef(data) && isShallow(data) && data.value],
	["ShallowReactive", (data) => isReactive(data) && isShallow(data) && toRaw(data)],
	["Ref", (data) => isRef(data) && data.value],
	["Reactive", (data) => isReactive(data) && toRaw(data)]
];
var plugin$2 = /* @__PURE__ */ defineNuxtPlugin({
	name: "nuxt:revive-payload:server",
	setup() {
		for (const [reducer, fn] of reducers) definePayloadReducer(reducer, fn);
	}
});
//#endregion
//#region node_modules/@pinia/nuxt/dist/runtime/plugin.js
var plugin$1 = defineNuxtPlugin({
	name: "pinia",
	setup(nuxtApp) {
		const pinia = createPinia();
		nuxtApp.vueApp.use(pinia);
		setActivePinia(pinia);
		if (nuxtApp.payload && nuxtApp.payload.pinia) pinia.state.value = nuxtApp.payload.pinia;
		return { provide: { pinia } };
	},
	hooks: { "app:rendered"() {
		const nuxtApp = useNuxtApp();
		nuxtApp.payload.pinia = toRaw(nuxtApp.$pinia).state.value;
		setActivePinia(void 0);
	} }
});
//#endregion
//#region node_modules/nuxt-site-config/dist/runtime/app/composables/useSiteConfig.js
function useSiteConfig(options) {
	const stack = useRequestEvent()?.context.siteConfig.get(defu({ resolveRefs: true }, options));
	delete stack._priority;
	return stack;
}
//#endregion
//#region node_modules/nuxt-seo-utils/dist/runtime/app/plugins/siteConfig.js
var siteConfig_default = defineNuxtPlugin(() => {
	const head = injectHead();
	if (!head) return;
	const { tagPriority, separator, titleSeparator } = useRuntimeConfig().public["seo-utils"];
	const siteConfig = useSiteConfig();
	const resolvedSeparator = siteConfig.separator || separator || siteConfig.titleSeparator || titleSeparator;
	const resolvedTitleSeparator = siteConfig.titleSeparator || titleSeparator || siteConfig.separator || separator;
	const input = {
		meta: [],
		templateParams: {
			site: siteConfig,
			siteUrl: siteConfig.url,
			siteName: siteConfig.name
		}
	};
	if (resolvedSeparator) input.templateParams.separator = resolvedSeparator;
	if (resolvedTitleSeparator) input.templateParams.titleSeparator = resolvedTitleSeparator;
	if (siteConfig.description) {
		input.templateParams.siteDescription = siteConfig.description;
		input.meta.push({
			name: "description",
			content: "%site.description",
			tagPriority
		});
	}
	head.push(input);
});
//#endregion
//#region node_modules/@unhead/vue/dist/plugins.mjs
var plugins_exports = /* @__PURE__ */ __exportAll({});
__reExport(plugins_exports, import_unhead_plugins);
//#endregion
//#region node_modules/nuxt-seo-utils/dist/runtime/app/plugins/inferSeoMetaPlugin.js
var inferSeoMetaPlugin_default = defineNuxtPlugin(() => {
	const head = injectHead();
	if (!head) return;
	head.use(plugins_exports.TemplateParamsPlugin);
	head.use((0, plugins_exports.InferSeoMetaPlugin)());
});
//#endregion
//#region node_modules/nuxt-seo-utils/dist/runtime/app/composables/polyfills.js
function useI18n$1() {
	const siteConfig = useSiteConfig({ resolveRefs: false });
	return {
		t: (_, fallback, _options) => fallback,
		te: (_) => false,
		strategy: "no_prefix",
		defaultLocale: computed(() => {
			return toValue(siteConfig.defaultLocale) || "en";
		}),
		locale: computed(() => {
			return toValue(siteConfig.currentLocale) || toValue(siteConfig.defaultLocale) || "en";
		})
	};
}
//#endregion
//#region node_modules/nuxt-seo-utils/dist/runtime/app/composables/useFallbackTitle.js
function useFallbackTitle() {
	const route = useRoute$1();
	const err = /* @__PURE__ */ useError();
	let i18n;
	try {
		i18n = useI18n$1();
	} catch {}
	return computed(() => {
		if (err.value?.statusCode && [404, 500].includes(err.value.statusCode)) return `${err.value.statusCode} - ${err.value.message}`;
		if (typeof route.meta?.title === "string") return route.meta?.title;
		const lastSegment = withoutTrailingSlash(route.path || "/").split("/").pop();
		let fallback = lastSegment ? titleCase(lastSegment) : null;
		const matched = route.matched?.at(-1);
		if (matched) {
			const routeName = String(matched.name).split("___")?.[0];
			if (routeName && i18n) fallback = i18n.t(`pages.${routeName}.title`, fallback || "", { missingWarn: false }) || fallback;
		}
		return fallback;
	});
}
//#endregion
//#region node_modules/nuxt-seo-utils/dist/runtime/app/plugins/titles.js
var titles_default = defineNuxtPlugin({
	name: "nuxt-seo:fallback-titles",
	env: { islands: false },
	setup() {
		const title = useFallbackTitle();
		useHead$1({ title: () => title.value }, { tagPriority: 101 });
	}
});
//#endregion
//#region node_modules/nuxt-schema-org/dist/vendor/schema-org-v3/shared/schema-org.BKJGr5UQ.mjs
// @__NO_SIDE_EFFECTS__
function defineSchemaOrgResolver(schema) {
	return schema;
}
var PROTOCOL_RE = /^[\s\w\0+.-]{2,}:(?:[/\\]{2})?/;
var JOIN_LEADING_SLASH_RE = /^\.?\//;
function hasProtocol$1(input) {
	return PROTOCOL_RE.test(input);
}
function withoutTrailingSlash$1(input = "") {
	return (input.endsWith("/") ? input.slice(0, -1) : input) || "/";
}
function withTrailingSlash$1(input = "") {
	return input.endsWith("/") ? input : `${input}/`;
}
function joinURL$1(base, input) {
	if (!input || input === "/") return base || "";
	return base ? withTrailingSlash$1(base) + input.replace(JOIN_LEADING_SLASH_RE, "") : input;
}
function withBase$1(input, base) {
	if (!base || base === "/" || hasProtocol$1(input)) return input;
	const normalizedBase = withoutTrailingSlash$1(base);
	if (input.startsWith(normalizedBase)) {
		const nextChar = input[normalizedBase.length];
		if (!nextChar || nextChar === "/" || nextChar === "?") return input;
	}
	return joinURL$1(normalizedBase, input);
}
function idReference(node) {
	return { "@id": typeof node !== "string" ? node["@id"] : node };
}
var IS_VALID_W3C_DATE = [
	/(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d\.\d+([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))|(\d{4}-[01]\d-[0-3]\dT[0-2]\d:[0-5]\d([+-][0-2]\d:[0-5]\d|Z))/,
	/^\d{4}-[01]\d-[0-3]\d$/,
	/^\d{4}-[01]\d$/,
	/^\d{4}$/
];
function isValidW3CDate(d) {
	return IS_VALID_W3C_DATE.some((r) => r.test(d));
}
function resolvableDateToIso(val) {
	if (!val) return val;
	try {
		if (val instanceof Date) return val.toISOString();
		else if (isValidW3CDate(val)) return val;
		else return new Date(Date.parse(val)).toISOString();
	} catch {}
	return typeof val === "string" ? val : val.toString();
}
var IdentityId = "#identity";
function isHomePage(meta) {
	return meta.url === meta.host;
}
function setIfEmpty(node, field, value) {
	if (node?.[field] === void 0 && value != null) node[field] = value;
}
function asArray(input) {
	return Array.isArray(input) ? input : [input];
}
function prefixId(url, id) {
	if (hasProtocol$1(id)) return id;
	if (!id.includes("#")) id = `#${id}`;
	return `${url || ""}${id}`;
}
function resolveDefaultType(node, defaultType) {
	const val = node["@type"];
	if (val === defaultType) return;
	if (typeof val === "string" && typeof defaultType === "string") {
		if (val !== defaultType) node["@type"] = [defaultType, val];
		return;
	}
	const types = new Set(asArray(defaultType));
	for (const t of asArray(val)) if (t != null) types.add(t);
	const resolved = [...types];
	node["@type"] = resolved.length === 1 ? resolved[0] : resolved;
}
function resolveWithBase(base, urlOrPath) {
	if (!base || !urlOrPath || hasProtocol$1(urlOrPath) || urlOrPath[0] !== "/" && urlOrPath[0] !== "#") return urlOrPath;
	return withBase$1(urlOrPath, base);
}
function resolveAsGraphKey(key) {
	if (!key) return key;
	return key.substring(key.lastIndexOf("#"));
}
function stripEmptyProperties(obj) {
	for (const k in obj) {
		if (!hasOwn(obj, k)) continue;
		const v = obj[k];
		if (v === "" || v === void 0) delete obj[k];
		else if (typeof v === "object" && v !== null) {
			if (v.__v_isReadonly || v.__v_isRef) continue;
			stripEmptyProperties(v);
		}
	}
	return obj;
}
function stripNullProperties(obj) {
	if (Array.isArray(obj)) {
		let next = 0;
		for (let i = 0; i < obj.length; i++) {
			const v = obj[i];
			if (v === null) continue;
			if (typeof v === "object" && v !== null) stripNullProperties(v);
			obj[next++] = v;
		}
		obj.length = next;
		return obj;
	}
	for (const k in obj) {
		if (!hasOwn(obj, k)) continue;
		const v = obj[k];
		if (v === null) delete obj[k];
		else if (typeof v === "object") {
			if (v.__v_isReadonly || v.__v_isRef) continue;
			stripNullProperties(v);
		}
	}
	return obj;
}
var interactionCounterResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "InteractionCounter" } });
var propertyValueResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "PropertyValue" } });
var definedRegionResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "DefinedRegion" } });
var quantitativeValueResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	cast(node) {
		if (typeof node === "number") return { value: node };
		return node;
	},
	defaults: { "@type": "QuantitativeValue" },
	resolve(node, ctx) {
		node.valueReference = resolveRelation(node.valueReference, ctx, quantitativeValueResolver);
		return node;
	}
});
var monetaryAmountResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "MonetaryAmount" },
	resolve(node, ctx) {
		if (typeof node.value === "object") node.value = resolveRelation(node.value, ctx, quantitativeValueResolver);
		return node;
	}
});
var merchantReturnPolicyResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "MerchantReturnPolicy" },
	resolve(node, ctx) {
		if (node.returnPolicyCategory) node.returnPolicyCategory = withBase$1(node.returnPolicyCategory, "https://schema.org/");
		if (node.returnFees) node.returnFees = withBase$1(node.returnFees, "https://schema.org/");
		if (node.returnMethod) node.returnMethod = withBase$1(node.returnMethod, "https://schema.org/");
		node.returnShippingFeesAmount = resolveRelation(node.returnShippingFeesAmount, ctx, monetaryAmountResolver);
		return node;
	}
});
var unitPriceSpecificationResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "UnitPriceSpecification" },
	resolve(node, ctx) {
		if (node.price !== void 0) setIfEmpty(node, "priceCurrency", ctx.meta.currency);
		if (node.priceType) node.priceType = withBase$1(node.priceType, "https://schema.org/");
		node.referenceQuantity = resolveRelation(node.referenceQuantity, ctx, quantitativeValueResolver);
		node.validForMemberTier = resolveRelation(node.validForMemberTier, ctx, memberProgramTierResolver);
		node.validFrom = resolvableDateToIso(node.validFrom);
		node.validThrough = resolvableDateToIso(node.validThrough);
		return node;
	}
});
var addressResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "PostalAddress" } });
var listItemResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	cast(node) {
		if (typeof node === "string") node = { name: node };
		return node;
	},
	defaults: { "@type": "ListItem" },
	resolve(node, ctx) {
		if (typeof node.item === "string") node.item = resolveWithBase(ctx.meta.host, node.item);
		else if (typeof node.item === "object") node.item = resolveRelation(node.item, ctx);
		if (node.url) node.url = resolveWithBase(ctx.meta.host, node.url);
		return node;
	}
});
var PrimaryBreadcrumbId = "#breadcrumb";
var breadcrumbResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "BreadcrumbList" },
	idPrefix: ["url", PrimaryBreadcrumbId],
	resolve(breadcrumb, ctx) {
		if (breadcrumb.itemListElement) {
			let index = 1;
			breadcrumb.itemListElement = resolveRelation(breadcrumb.itemListElement, ctx, listItemResolver, {
				array: true,
				afterResolve(node) {
					setIfEmpty(node, "position", index++);
				}
			});
		}
		return breadcrumb;
	},
	resolveRootNode(node, { find }) {
		const webPage = find(PrimaryWebPageId);
		if (webPage) setIfEmpty(webPage, "breadcrumb", idReference(node));
	}
});
var clipResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "Clip" },
	resolve(node, ctx) {
		node.url = resolveWithBase(ctx.meta.host, node.url);
		return node;
	}
});
var broadcastEventResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "BroadcastEvent" },
	resolve(node) {
		node.startDate = resolvableDateToIso(node.startDate);
		node.endDate = resolvableDateToIso(node.endDate);
		return node;
	}
});
var seekToActionResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "SeekToAction" },
	resolve(node, ctx) {
		node.target = resolveWithBase(ctx.meta.host, node.target);
		return node;
	}
});
var videoResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	cast(input) {
		if (typeof input === "string") input = { url: input };
		return input;
	},
	alias: "video",
	defaults: { "@type": "VideoObject" },
	inheritMeta: [
		{
			meta: "title",
			key: "name"
		},
		"description",
		"image",
		"inLanguage",
		{
			meta: "datePublished",
			key: "uploadDate"
		}
	],
	idPrefix: "host",
	resolve(video, ctx) {
		if (video.uploadDate) video.uploadDate = resolvableDateToIso(video.uploadDate);
		video.expires = resolvableDateToIso(video.expires);
		if (video.url) video.url = resolveWithBase(ctx.meta.host, video.url);
		if (video.contentUrl) video.contentUrl = resolveWithBase(ctx.meta.host, video.contentUrl);
		if (video.embedUrl) video.embedUrl = resolveWithBase(ctx.meta.host, video.embedUrl);
		if (video.caption && !video.description) video.description = video.caption;
		if (!video.description) video.description = "No description";
		if (video.thumbnailUrl && (typeof video.thumbnailUrl === "string" || Array.isArray(video.thumbnailUrl))) {
			const images = asArray(video.thumbnailUrl).map((image) => resolveWithBase(ctx.meta.host, image));
			video.thumbnailUrl = images.length > 1 ? images : images[0];
		}
		if (video.thumbnail) video.thumbnail = resolveRelation(video.thumbnail, ctx, imageResolver);
		video.hasPart = resolveRelation(video.hasPart, ctx, clipResolver);
		video.interactionStatistic = resolveRelation(video.interactionStatistic, ctx, interactionCounterResolver);
		video.potentialAction = resolveRelation(video.potentialAction, ctx, seekToActionResolver);
		video.publication = resolveRelation(video.publication, ctx, broadcastEventResolver);
		return video;
	},
	resolveRootNode(video, { find, meta }) {
		if (video.image && !video.thumbnailUrl) {
			const firstImage = asArray(video.image)[0];
			if (typeof firstImage === "string") setIfEmpty(video, "thumbnailUrl", resolveWithBase(meta.host, firstImage));
			else if (firstImage?.["@id"]) setIfEmpty(video, "thumbnailUrl", find(firstImage["@id"], isImageObject)?.url);
		}
	}
});
var PrimaryArticleId = "#article";
var searchActionResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: {
		"@type": "SearchAction",
		"target": { "@type": "EntryPoint" },
		"query-input": {
			"@type": "PropertyValueSpecification",
			"valueRequired": true,
			"valueName": "search_term_string"
		}
	},
	resolve(node, ctx) {
		if (typeof node.target === "string") node.target = {
			"@type": "EntryPoint",
			"urlTemplate": resolveWithBase(ctx.meta.host, node.target)
		};
		return node;
	}
});
var PrimaryWebSiteId = "#website";
var webSiteResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "WebSite" },
	inheritMeta: ["inLanguage", {
		meta: "host",
		key: "url"
	}],
	idPrefix: ["host", PrimaryWebSiteId],
	resolve(node, ctx) {
		node.potentialAction = resolveRelation(node.potentialAction, ctx, searchActionResolver, { array: true });
		node.publisher = resolveRelation(node.publisher, ctx);
		node.dateModified = resolvableDateToIso(node.dateModified);
		node.datePublished = resolvableDateToIso(node.datePublished);
		return node;
	},
	resolveRootNode(node, { find }) {
		if (resolveAsGraphKey(node["@id"]) === "#website") {
			const identity = find(IdentityId);
			if (identity) setIfEmpty(node, "publisher", idReference(identity));
			const webPage = find(PrimaryWebPageId);
			if (webPage) setIfEmpty(webPage, "isPartOf", idReference(node));
		}
		return node;
	}
});
var personResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	cast(node) {
		if (typeof node === "string") return { name: node };
		return node;
	},
	defaults: { "@type": "Person" },
	idPrefix: ["host", IdentityId],
	resolve(node, ctx) {
		if (node.identifier) {
			const resolveIdentifier = (identifier) => typeof identifier === "string" ? identifier : resolveRelation(identifier, ctx, propertyValueResolver);
			node.identifier = Array.isArray(node.identifier) ? node.identifier.map(resolveIdentifier) : resolveIdentifier(node.identifier);
		}
		node.agentInteractionStatistic = resolveRelation(node.agentInteractionStatistic, ctx, interactionCounterResolver);
		node.interactionStatistic = resolveRelation(node.interactionStatistic, ctx, interactionCounterResolver);
		if (node.url) node.url = resolveWithBase(ctx.meta.host, node.url);
		return node;
	},
	resolveRootNode(node, { find, meta }) {
		if (resolveAsGraphKey(node["@id"]) === IdentityId) {
			setIfEmpty(node, "url", meta.host);
			const webPage = find(PrimaryWebPageId);
			if (webPage && isHomePage(meta)) setIfEmpty(webPage, "about", idReference(node));
			const webSite = find(PrimaryWebSiteId);
			if (webSite) setIfEmpty(webSite, "publisher", idReference(node));
		}
		const article = find(PrimaryArticleId);
		if (article) setIfEmpty(article, "author", idReference(node));
	}
});
var readActionResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "ReadAction" },
	resolve(node, ctx) {
		node.target ||= [];
		if (!node.target.includes(ctx.meta.url)) node.target.unshift(ctx.meta.url);
		return node;
	}
});
var speakableSpecificationResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "SpeakableSpecification" } });
var webPageElementResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "WebPageElement" } });
var PrimaryWebPageId = "#webpage";
var webPageResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults({ meta }) {
		const endPath = withoutTrailingSlash$1(meta.url.substring(meta.url.lastIndexOf("/") + 1));
		let type = "WebPage";
		switch (endPath) {
			case "about":
			case "about-us":
				type = "AboutPage";
				break;
			case "search":
				type = "SearchResultsPage";
				break;
			case "checkout":
				type = "CheckoutPage";
				break;
			case "contact":
			case "get-in-touch":
			case "contact-us":
				type = "ContactPage";
				break;
			case "faq": type = "FAQPage";
		}
		return { "@type": type };
	},
	idPrefix: ["url", PrimaryWebPageId],
	inheritMeta: [
		{
			meta: "title",
			key: "name"
		},
		"description",
		"datePublished",
		"dateModified",
		"url"
	],
	resolve(node, ctx) {
		node.dateCreated = resolvableDateToIso(node.dateCreated);
		node.dateModified = resolvableDateToIso(node.dateModified);
		node.datePublished = resolvableDateToIso(node.datePublished);
		resolveDefaultType(node, "WebPage");
		node.about = resolveRelation(node.about, ctx, organizationResolver);
		node.breadcrumb = resolveRelation(node.breadcrumb, ctx, breadcrumbResolver);
		node.author = resolveRelation(node.author, ctx, personResolver);
		if (node.hasPart) {
			const resolvePart = (part) => {
				return typeof part === "object" && part !== null && (part["@type"] === "WebPageElement" || "cssSelector" in part) ? resolveRelation(part, ctx, webPageElementResolver) : resolveRelation(part, ctx);
			};
			node.hasPart = Array.isArray(node.hasPart) ? node.hasPart.map(resolvePart) : resolvePart(node.hasPart);
		}
		node.primaryImageOfPage = resolveRelation(node.primaryImageOfPage, ctx, imageResolver);
		node.speakable = resolveRelation(node.speakable, ctx, speakableSpecificationResolver);
		node.video = resolveRelation(node.video, ctx, videoResolver);
		if (Array.isArray(node["@type"]) && node["@type"].includes("ProfilePage")) node.mainEntity = resolveIdentityRelation(node.mainEntity, ctx, {
			organization: organizationResolver,
			person: personResolver
		}, { root: true });
		if (node.potentialAction) {
			const resolveAction = (action) => {
				if (!action || typeof action !== "object") return action;
				const type = action["@type"];
				return type === "ReadAction" || Array.isArray(type) && type.includes("ReadAction") || "target" in action ? resolveRelation(action, ctx, readActionResolver) : resolveRelation(action, ctx);
			};
			node.potentialAction = Array.isArray(node.potentialAction) ? node.potentialAction.map(resolveAction) : resolveAction(node.potentialAction);
		}
		if (node["@type"] === "WebPage" && ctx.meta.url) setIfEmpty(node, "potentialAction", [{
			"@type": "ReadAction",
			"target": [ctx.meta.url]
		}]);
		return node;
	},
	resolveRootNode(webPage, { find, meta }) {
		const identity = find(IdentityId);
		const webSite = find(PrimaryWebSiteId);
		const logo = find("#logo");
		if (identity && isHomePage(meta)) setIfEmpty(webPage, "about", idReference(identity));
		if (logo) setIfEmpty(webPage, "primaryImageOfPage", idReference(logo));
		if (webSite) setIfEmpty(webPage, "isPartOf", idReference(webSite));
		const breadcrumb = find(PrimaryBreadcrumbId);
		if (breadcrumb) setIfEmpty(webPage, "breadcrumb", idReference(breadcrumb));
		return webPage;
	}
});
var contactPointResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "ContactPoint" } });
var creditCardResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "CreditCard" } });
var memberProgramTierResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "MemberProgramTier" },
	resolve(node, ctx) {
		node.hasTierBenefit = Array.isArray(node.hasTierBenefit) ? node.hasTierBenefit.map((benefit) => withBase$1(benefit, "https://schema.org/")) : withBase$1(node.hasTierBenefit, "https://schema.org/");
		if (node.hasTierRequirement) {
			const requirement = node.hasTierRequirement;
			if (typeof requirement === "object") {
				const types = asArray(requirement["@type"]);
				if (types.includes("CreditCard")) node.hasTierRequirement = resolveRelation(requirement, ctx, creditCardResolver);
				else if (types.includes("MonetaryAmount") || "currency" in requirement) node.hasTierRequirement = resolveRelation(requirement, ctx, monetaryAmountResolver);
				else node.hasTierRequirement = resolveRelation(requirement, ctx, unitPriceSpecificationResolver);
			}
		}
		node.isTierOf = resolveRelation(node.isTierOf, ctx, memberProgramResolver);
		node.membershipPointsEarned = resolveRelation(node.membershipPointsEarned, ctx, quantitativeValueResolver);
		if (node.url) node.url = resolveWithBase(ctx.meta.host, node.url);
		return node;
	}
});
var memberProgramResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "MemberProgram" },
	resolve(node, ctx) {
		node.hasTiers = resolveRelation(node.hasTiers, ctx, memberProgramTierResolver);
		if (node.url) node.url = resolveWithBase(ctx.meta.host, node.url);
		return node;
	}
});
var servicePeriodResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "ServicePeriod" },
	resolve(node, ctx) {
		node.duration = resolveRelation(node.duration, ctx, quantitativeValueResolver);
		return node;
	}
});
var shippingRateSettingsResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "ShippingRateSettings" } });
var shippingSeasonalOverrideResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "OpeningHoursSpecification" },
	resolve(node) {
		node.validFrom = resolvableDateToIso(node.validFrom);
		node.validThrough = resolvableDateToIso(node.validThrough);
		return node;
	}
});
var shippingConditionsResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "ShippingConditions" },
	resolve(node, ctx) {
		node.numItems = resolveRelation(node.numItems, ctx, quantitativeValueResolver);
		node.orderValue = resolveRelation(node.orderValue, ctx, monetaryAmountResolver);
		node.seasonalOverride = resolveRelation(node.seasonalOverride, ctx, shippingSeasonalOverrideResolver);
		node.shippingDestination = resolveRelation(node.shippingDestination, ctx, definedRegionResolver);
		node.shippingOrigin = resolveRelation(node.shippingOrigin, ctx, definedRegionResolver);
		if (node.shippingRate) node.shippingRate = typeof node.shippingRate === "object" && ("orderPercentage" in node.shippingRate || "weightPercentage" in node.shippingRate) ? resolveRelation(node.shippingRate, ctx, shippingRateSettingsResolver) : resolveRelation(node.shippingRate, ctx, monetaryAmountResolver);
		node.transitTime = resolveRelation(node.transitTime, ctx, servicePeriodResolver);
		node.weight = resolveRelation(node.weight, ctx, quantitativeValueResolver);
		return node;
	}
});
var shippingServiceResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "ShippingService" },
	resolve(node, ctx) {
		if (node.fulfillmentType) node.fulfillmentType = withBase$1(node.fulfillmentType, "https://schema.org/");
		node.handlingTime = resolveRelation(node.handlingTime, ctx, servicePeriodResolver);
		node.shippingConditions = resolveRelation(node.shippingConditions, ctx, shippingConditionsResolver);
		node.validForMemberTier = resolveRelation(node.validForMemberTier, ctx, memberProgramTierResolver);
		return node;
	}
});
var organizationResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	cast(node) {
		if (typeof node === "string") return { name: node };
		return node;
	},
	defaults: { "@type": "Organization" },
	idPrefix: ["host", IdentityId],
	inheritMeta: [{
		meta: "host",
		key: "url"
	}],
	resolve(node, ctx) {
		resolveDefaultType(node, "Organization");
		node.address = resolveRelation(node.address, ctx, addressResolver);
		node.agentInteractionStatistic = resolveRelation(node.agentInteractionStatistic, ctx, interactionCounterResolver);
		node.contactPoint = resolveRelation(node.contactPoint, ctx, contactPointResolver);
		node.hasMemberProgram = resolveRelation(node.hasMemberProgram, ctx, memberProgramResolver);
		node.hasMerchantReturnPolicy = resolveRelation(node.hasMerchantReturnPolicy, ctx, merchantReturnPolicyResolver);
		node.hasShippingService = resolveRelation(node.hasShippingService, ctx, shippingServiceResolver);
		if (node.identifier) {
			const resolveIdentifier = (identifier) => typeof identifier === "string" ? identifier : resolveRelation(identifier, ctx, propertyValueResolver);
			node.identifier = Array.isArray(node.identifier) ? node.identifier.map(resolveIdentifier) : resolveIdentifier(node.identifier);
		}
		node.interactionStatistic = resolveRelation(node.interactionStatistic, ctx, interactionCounterResolver);
		node.numberOfEmployees = resolveRelation(node.numberOfEmployees, ctx, quantitativeValueResolver);
		if (node.url) node.url = resolveWithBase(ctx.meta.host, node.url);
		return node;
	},
	resolveRootNode(node, ctx) {
		const isIdentity = resolveAsGraphKey(node["@id"]) === IdentityId;
		const webPage = ctx.find(PrimaryWebPageId);
		if (node.logo && isIdentity) {
			const logoNode = resolveRelation(Array.isArray(node.logo) ? node.logo[0] : node.logo, ctx, imageResolver, {
				root: true,
				afterResolve(logo) {
					logo["@id"] = prefixId(ctx.meta.host, "#logo");
					setIfEmpty(logo, "caption", node.name);
				}
			});
			if (webPage && logoNode) setIfEmpty(webPage, "primaryImageOfPage", idReference(logoNode));
			if (node["@type"] === "Organization") node.logo = logoNode;
			else if (!ctx.find("#organization")) {
				const resolvedLogo = logoNode && typeof logoNode === "object" && logoNode["@id"] ? ctx.find(logoNode["@id"], isImageObject) : null;
				ctx.nodes.push({
					"@type": "Organization",
					"name": node.name,
					"url": node.url,
					"sameAs": node.sameAs,
					"address": node.address,
					"logo": resolvedLogo?.url,
					"_priority": -1,
					"@id": prefixId(ctx.meta.host, "#organization")
				});
			}
			if (node["@type"] !== "Organization") delete node.logo;
		}
		if (isIdentity && webPage && isHomePage(ctx.meta)) setIfEmpty(webPage, "about", idReference(node));
		const webSite = ctx.find(PrimaryWebSiteId);
		if (webSite) setIfEmpty(webSite, "publisher", idReference(node));
	}
});
function isImageObject(node) {
	return typeof node.url === "string" || typeof node.contentUrl === "string";
}
var imageResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	alias: "image",
	cast(input) {
		if (typeof input === "string") input = { url: input };
		return input;
	},
	defaults: { "@type": "ImageObject" },
	inheritMeta: ["inLanguage"],
	idPrefix: "host",
	resolve(image, ctx) {
		const { meta } = ctx;
		if (image.url) image.url = resolveWithBase(meta.host, image.url);
		if (image.contentUrl) image.contentUrl = resolveWithBase(meta.host, image.contentUrl);
		setIfEmpty(image, "contentUrl", image.url);
		setIfEmpty(image, "url", image.contentUrl);
		image.creator = resolveIdentityRelation(image.creator, ctx, {
			organization: organizationResolver,
			person: personResolver
		}, { root: true });
		if (image.license) image.license = resolveWithBase(meta.host, image.license);
		if (image.acquireLicensePage) image.acquireLicensePage = resolveWithBase(meta.host, image.acquireLicensePage);
		if (image.height && !image.width) delete image.height;
		if (image.width && !image.height) delete image.width;
		return image;
	}
});
var ALIAS_RE = /([a-z])([A-Z])/g;
function nextNodeId(ctx, alias) {
	ctx.nodeIdCounters[alias] = (ctx.nodeIdCounters[alias] || 0) + 1;
	return ctx.nodeIdCounters[alias].toString();
}
function resolveMeta(meta) {
	if (!meta.path) meta.path = "/";
	if (!meta.host && false);
	if (meta.path !== "/") {
		if (meta.trailingSlash && !meta.path.endsWith("/")) meta.path = withTrailingSlash$1(meta.path);
		else if (!meta.trailingSlash && meta.path.endsWith("/")) meta.path = withoutTrailingSlash$1(meta.path);
	}
	meta.url = joinURL$1(meta.host || "", meta.path);
	return meta;
}
function resolveNode(node, ctx, resolver) {
	if (resolver?.cast) node = resolver.cast(node, ctx);
	if (resolver?.defaults) {
		let defaults = resolver.defaults;
		if (typeof defaults === "function") defaults = defaults(ctx);
		node = {
			...defaults,
			...node
		};
	}
	const inheritMeta = resolver?.inheritMeta;
	if (inheritMeta) for (let i = 0; i < inheritMeta.length; i++) {
		const entry = inheritMeta[i];
		if (typeof entry === "string") setIfEmpty(node, entry, ctx.meta[entry]);
		else setIfEmpty(node, entry.key, ctx.meta[entry.meta]);
	}
	if (resolver?.resolve) node = resolver.resolve(node, ctx);
	for (const k in node) {
		const v = node[k];
		if (Array.isArray(v)) for (let i = 0; i < v.length; i++) {
			const item = v[i];
			if (typeof item === "object" && item?._resolver) node[k][i] = resolveRelation(item, ctx, item._resolver);
		}
		else if (typeof v === "object" && v?._resolver) node[k] = resolveRelation(v, ctx, v._resolver);
	}
	stripEmptyProperties(node);
	return node;
}
function resolveNodeId(node, ctx, resolver, resolveAsRoot = false) {
	if (node["@id"] && node["@id"].startsWith("http")) return node;
	const prefix = resolver ? (Array.isArray(resolver.idPrefix) ? resolver.idPrefix[0] : resolver.idPrefix) || "url" : "url";
	const rootId = node["@id"] || (resolver ? Array.isArray(resolver.idPrefix) ? resolver.idPrefix?.[1] : void 0 : "");
	if (!node["@id"] && resolveAsRoot && rootId) {
		node["@id"] = prefixId(ctx.meta[prefix], rootId);
		return node;
	}
	if (node["@id"]?.startsWith("#/schema/") || node["@id"]?.startsWith("/")) {
		node["@id"] = prefixId(ctx.meta[prefix], node["@id"]);
		return node;
	}
	let alias = resolver?.alias;
	if (!alias) alias = (asArray(node["@type"])?.[0] || "").replace(ALIAS_RE, "$1-$2").toLowerCase();
	node["@id"] = prefixId(ctx.meta[prefix], `#/schema/${alias}/${node["@id"] || nextNodeId(ctx, alias)}`);
	return node;
}
function resolveRelation(input, ctx, fallbackResolver, options = {}) {
	if (!input) return input;
	const items = asArray(input);
	const ids = [];
	for (let i = 0; i < items.length; i++) {
		const a = items[i];
		if (!a) {
			ids.push(a);
			continue;
		}
		let keyCount = 0;
		for (const _ in a) keyCount++;
		if (keyCount === 1 && a["@id"] || keyCount === 2 && a["@id"] && a["@type"]) {
			ids.push(resolveNodeId({ "@id": ctx.find(a["@id"])?.["@id"] || a["@id"] }, ctx));
			continue;
		}
		let resolver = fallbackResolver;
		if (a._resolver && typeof a._resolver !== "string") {
			resolver = a._resolver;
			delete a._resolver;
		}
		if (!resolver) {
			ids.push(a);
			continue;
		}
		let node = resolveNode(a, ctx, resolver);
		if (options.afterResolve) options.afterResolve(node);
		if (options.generateId || options.root) node = resolveNodeId(node, ctx, resolver, false);
		if (options.root) {
			if (resolver.resolveRootNode) resolver.resolveRootNode(node, ctx);
			ctx.push(node);
			ids.push(idReference(node["@id"]));
			continue;
		}
		ids.push(node);
	}
	return !options.array && ids.length === 1 ? ids[0] : ids;
}
function merge(target, source) {
	if (!source) return target;
	for (const key in source) {
		if (!hasOwn(source, key) || key === "__proto__" || key === "constructor" || key === "prototype") continue;
		const value = source[key];
		if (value === void 0) continue;
		if (Array.isArray(target[key])) {
			if (Array.isArray(value)) {
				const merged = [...target[key], ...value];
				if (key === "@type") target[key] = [...new Set(merged)];
				else if (key === "itemListElement") {
					merged.sort((a, b) => (a.position || 0) - (b.position || 0));
					for (let i = 0; i < merged.length; i++) merged[i].position = i + 1;
					target[key] = merged;
				} else if (key === "potentialAction") {
					const byType = /* @__PURE__ */ Object.create(null);
					for (const action of merged) {
						const type = action["@type"];
						if (byType[type]) {
							if (action.target && byType[type].target) {
								const a = Array.isArray(byType[type].target) ? byType[type].target : [byType[type].target];
								const b = Array.isArray(action.target) ? action.target : [action.target];
								byType[type].target = [.../* @__PURE__ */ new Set([...a, ...b])];
							}
						} else byType[type] = { ...action };
					}
					target[key] = Object.values(byType);
				} else if (merged.length > 0 && merged.every((item) => item && typeof item === "object" && item["@type"])) {
					const byType = /* @__PURE__ */ Object.create(null);
					for (const item of merged) byType[item["@type"]] = item;
					target[key] = Object.values(byType);
				} else target[key] = merged;
			} else target[key] = merge(target[key], [value]);
		} else if (target[key] && typeof target[key] === "object" && typeof value === "object" && !Array.isArray(value)) target[key] = merge({ ...target[key] }, value);
		else target[key] = value;
	}
	return target;
}
var DOMAIN_RE = /(?:https?:)?\/\//;
function indexNode(index, node) {
	if (!node["@id"]) return;
	const nodeId = node["@id"];
	const fragmentKey = resolveAsGraphKey(nodeId);
	index.set(fragmentKey, node);
	index.set(nodeId, node);
	const domainKey = nodeId.replace(DOMAIN_RE, "").split("/")[0];
	index.set(domainKey, node);
}
function createSchemaOrgGraph() {
	let ctx;
	function find(id, guard) {
		const matchFragment = id[0] === "#";
		const matchDomain = id[0] === "/" && id[1] === "/";
		const key = matchFragment ? resolveAsGraphKey(id) : matchDomain ? id.replace(DOMAIN_RE, "").split("/")[0] : id;
		let node = ctx.nodeIndex.size > 0 ? ctx.nodeIndex.get(key) : void 0;
		if (!node) for (let i = 0; i < ctx.nodes.length; i++) {
			const candidate = ctx.nodes[i];
			const nodeId = candidate["@id"];
			if (!nodeId) continue;
			if ((matchFragment ? resolveAsGraphKey(nodeId) : matchDomain ? nodeId.replace(DOMAIN_RE, "").split("/")[0] : nodeId) === key) {
				node = candidate;
				break;
			}
		}
		if (!node || guard && !guard(node)) return null;
		return node;
	}
	ctx = {
		find,
		push(input) {
			if (Array.isArray(input)) for (let i = 0; i < input.length; i++) {
				const registeredNode = input[i];
				ctx.nodes.push(registeredNode);
				if (ctx.nodeIndex.size > 0) indexNode(ctx.nodeIndex, registeredNode);
			}
			else {
				const registeredNode = input;
				ctx.nodes.push(registeredNode);
				if (ctx.nodeIndex.size > 0) indexNode(ctx.nodeIndex, registeredNode);
			}
		},
		resolveGraph(meta) {
			for (const k in ctx.nodeIdCounters) delete ctx.nodeIdCounters[k];
			ctx.meta = resolveMeta({ ...meta });
			const len = ctx.nodes.length;
			for (let i = 0; i < len; i++) {
				let node = ctx.nodes[i];
				const resolver = node._resolver;
				node = resolveNode(node, ctx, resolver);
				node = resolveNodeId(node, ctx, resolver, true);
				ctx.nodes[i] = node;
			}
			const dedupedNodes = /* @__PURE__ */ Object.create(null);
			let hasDuplicates = false;
			ctx.nodeIndex.clear();
			for (let i = 0; i < ctx.nodes.length; i++) {
				const n = ctx.nodes[i];
				const nodeKey = resolveAsGraphKey(n["@id"]);
				if (dedupedNodes[nodeKey]) {
					hasDuplicates = true;
					if (n._dedupeStrategy !== "replace") dedupedNodes[nodeKey] = merge(dedupedNodes[nodeKey], n);
					else dedupedNodes[nodeKey] = n;
				} else dedupedNodes[nodeKey] = n;
			}
			if (hasDuplicates) ctx.nodes = Object.values(dedupedNodes);
			for (let i = 0; i < ctx.nodes.length; i++) indexNode(ctx.nodeIndex, ctx.nodes[i]);
			const countBeforeRelations = ctx.nodes.length;
			for (let i = 0; i < ctx.nodes.length; i++) {
				const node = ctx.nodes[i];
				if (node.image && typeof node.image === "string") node.image = resolveRelation(node.image, ctx, imageResolver, { root: true });
				node.translationOfWork = resolveRelation(node.translationOfWork, ctx);
				node.workTranslation = resolveRelation(node.workTranslation, ctx);
				const resolver = node._resolver;
				if (resolver?.resolveRootNode) resolver.resolveRootNode(node, ctx);
			}
			for (let i = 0; i < ctx.nodes.length; i++) delete ctx.nodes[i]._resolver;
			for (let i = 0; i < ctx.nodes.length; i++) stripNullProperties(ctx.nodes[i]);
			const needsDedupe = ctx.nodes.length > countBeforeRelations;
			const normalizedNodes = needsDedupe ? /* @__PURE__ */ Object.create(null) : null;
			const result = needsDedupe ? null : [];
			for (let i = 0; i < ctx.nodes.length; i++) {
				const n = ctx.nodes[i];
				const nodeKey = resolveAsGraphKey(n["@id"]);
				const keys = Object.keys(n);
				keys.sort();
				const newNode = {};
				let relationCount = 0;
				for (let j = 0; j < keys.length; j++) {
					const k = keys[j];
					if (k[0] === "_") continue;
					const v = n[k];
					if (v !== null && (Array.isArray(v) || typeof v === "object")) keys[relationCount++] = k;
					else newNode[k] = v;
				}
				for (let j = 0; j < relationCount; j++) {
					const k = keys[j];
					newNode[k] = n[k];
				}
				if (needsDedupe) normalizedNodes[nodeKey] = normalizedNodes[nodeKey] ? merge(normalizedNodes[nodeKey], newNode) : newNode;
				else result.push(newNode);
			}
			return needsDedupe ? Object.values(normalizedNodes) : result;
		},
		nodes: [],
		nodeIndex: /* @__PURE__ */ new Map(),
		nodeIdCounters: /* @__PURE__ */ Object.create(null),
		meta: resolveMeta({})
	};
	return ctx;
}
function resolveIdentityRelation(input, ctx, resolvers, options = {}) {
	if (!input) return input;
	const resolveIdentity = (identity) => {
		const types = typeof identity === "object" && identity ? asArray(identity["@type"]).filter((type) => typeof type === "string") : [];
		return resolveRelation(identity, ctx, types.length > 0 && !types.includes("Person") ? resolvers.organization : resolvers.person, options);
	};
	if (!Array.isArray(input)) return resolveIdentity(input);
	const resolved = input.map(resolveIdentity);
	return resolved.length === 1 ? resolved[0] : resolved;
}
var aggregateRatingResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "AggregateRating" },
	resolve(node, ctx) {
		node.itemReviewed = resolveRelation(node.itemReviewed, ctx);
		return node;
	}
});
var openingHoursResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: {
		"@type": "OpeningHoursSpecification",
		"opens": "00:00",
		"closes": "23:59"
	},
	resolve(node) {
		node.validFrom = resolvableDateToIso(node.validFrom);
		node.validThrough = resolvableDateToIso(node.validThrough);
		return node;
	}
});
var itemListResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "ItemList" },
	resolve(node, ctx) {
		if (node.itemListElement) {
			let index = 1;
			node.itemListElement = resolveRelation(node.itemListElement, ctx, listItemResolver, {
				array: true,
				afterResolve(node2) {
					setIfEmpty(node2, "position", index++);
				}
			});
		}
		return node;
	}
});
var ratingResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	cast(node) {
		if (typeof node === "number") return { ratingValue: node };
		return node;
	},
	defaults: {
		"@type": "Rating",
		"bestRating": 5,
		"worstRating": 1
	}
});
var reviewResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": "Review" },
	inheritMeta: ["inLanguage"],
	resolve(review, ctx) {
		review.reviewRating = resolveRelation(review.reviewRating, ctx, ratingResolver);
		review.author = resolveIdentityRelation(review.author, ctx, {
			organization: organizationResolver,
			person: personResolver
		});
		review.itemReviewed = resolveRelation(review.itemReviewed, ctx);
		review.negativeNotes = resolveRelation(review.negativeNotes, ctx, itemListResolver);
		review.positiveNotes = resolveRelation(review.positiveNotes, ctx, itemListResolver);
		review.contentReferenceTime = resolvableDateToIso(review.contentReferenceTime);
		review.datePublished = resolvableDateToIso(review.datePublished);
		return review;
	}
});
var geoCoordinatesResolver = /* @__PURE__ */ defineSchemaOrgResolver({ defaults: { "@type": "GeoCoordinates" } });
var localBusinessResolver = /* @__PURE__ */ defineSchemaOrgResolver({
	defaults: { "@type": ["Organization", "LocalBusiness"] },
	inheritMeta: [{
		key: "url",
		meta: "host"
	}, {
		key: "currenciesAccepted",
		meta: "currency"
	}],
	idPrefix: ["host", IdentityId],
	resolve(node, ctx) {
		resolveDefaultType(node, ["Organization", "LocalBusiness"]);
		node.address = resolveRelation(node.address, ctx, addressResolver);
		node.aggregateRating = resolveRelation(node.aggregateRating, ctx, aggregateRatingResolver);
		node.department = resolveRelation(node.department, ctx, localBusinessResolver);
		node.geo = resolveRelation(node.geo, ctx, geoCoordinatesResolver);
		node.openingHoursSpecification = resolveRelation(node.openingHoursSpecification, ctx, openingHoursResolver);
		node.review = resolveRelation(node.review, ctx, reviewResolver);
		if (node.menu) node.menu = resolveWithBase(ctx.meta.host, node.menu);
		node = resolveNode({ ...node }, ctx, organizationResolver);
		return node;
	},
	resolveRootNode(node, ctx) {
		organizationResolver.resolveRootNode(node, ctx);
		return node;
	}
});
function mergeObjects(target, source) {
	const result = { ...target };
	for (const key in source) {
		if (!hasOwn(source, key) || source[key] === void 0 || key === "__proto__" || key === "constructor" || key === "prototype") continue;
		if (result[key] && typeof result[key] === "object" && typeof source[key] === "object" && !Array.isArray(result[key]) && !Array.isArray(source[key])) result[key] = mergeObjects(result[key], source[key]);
		else if (!result[key]) result[key] = source[key];
	}
	return result;
}
function isSchemaOrgTag(tag) {
	return tag.tag === "script" && tag.props.type === "application/ld+json" && tag.props.nodes || tag.key === "schema-org-graph";
}
function UnheadSchemaOrg(config = {}, meta = () => ({}), options) {
	config = resolveMeta({ ...config });
	let graph;
	let resolvedMeta = {};
	return defineHeadPlugin((head) => {
		head.use(TemplateParamsPlugin);
		function collectTag(tag) {
			if (tag.tag === "script" && tag.props.type === "application/ld+json" && tag.props.nodes) {
				const nodes = tag.props.nodes;
				for (const node of Array.isArray(nodes) ? nodes : [nodes]) {
					if (typeof node !== "object" || node === null) continue;
					const newNode = {
						...node,
						_dedupeStrategy: tag.tagDuplicateStrategy
					};
					graph.push(newNode);
				}
				tag.tagPosition = tag.tagPosition || (config.tagPosition === "head" ? "head" : "bodyClose");
			}
			if (tag.tag === "htmlAttrs" && typeof tag.props.lang === "string") resolvedMeta.inLanguage = tag.props.lang;
			else if (tag.tag === "title" && tag.textContent != null && typeof tag.textContent !== "function") resolvedMeta.title = String(tag.textContent);
			else if (tag.tag === "meta" && tag.props.name === "description" && typeof tag.props.content === "string") resolvedMeta.description = tag.props.content;
			else if (tag.tag === "link" && tag.props.rel === "canonical" && typeof tag.props.href === "string") {
				resolvedMeta.url = tag.props.href;
				if (resolvedMeta.url && !resolvedMeta.host) try {
					resolvedMeta.host = new URL(resolvedMeta.url).origin;
				} catch {}
			} else if (tag.tag === "meta" && tag.props.property === "og:image" && typeof tag.props.content === "string") resolvedMeta.image = tag.props.content;
			else if (tag.tag === "templateParams" && tag.props.schemaOrg) resolvedMeta = {
				...resolvedMeta,
				...tag.props.schemaOrg
			};
		}
		return {
			key: "schema-org",
			hooks: {
				"entries:resolve": (ctx) => {
					graph = graph || createSchemaOrgGraph();
					graph.nodes = [];
					graph.nodeIndex.clear();
					resolvedMeta = {};
					for (const entry of ctx.entries) if (entry._tags) {
						if (entry._tags.some(isSchemaOrgTag)) {
							delete entry._tags;
							continue;
						}
						for (const tag of entry._tags) collectTag(tag);
					}
				},
				"entries:normalize": ({ tags }) => {
					for (const tag of tags) collectTag(tag);
				},
				"tags:resolve": (ctx) => {
					for (const k in ctx.tags) {
						const tag = ctx.tags[k];
						if (tag.tag === "script" && tag.props.type === "application/ld+json" && tag.props.nodes) {
							delete tag.props.nodes;
							const resolvedGraph = graph.resolveGraph({
								...meta?.() || {},
								...config,
								...resolvedMeta
							});
							if (!resolvedGraph.length) {
								tag.props = {};
								return;
							}
							options?.minify || true;
							tag.innerHTML = JSON.stringify({
								"@context": "https://schema.org",
								"@graph": resolvedGraph
							}, (_, value) => {
								if (typeof value === "string") return processTemplateParams(value, head._templateParams, head._separator);
								return value;
							}, 0 );
							return;
						}
					}
				},
				"tags:afterResolve": (ctx) => {
					let firstNodeIdx;
					let toRemove;
					for (let i = 0; i < ctx.tags.length; i++) {
						const tag = ctx.tags[i];
						if (!tag?.props) continue;
						if (isSchemaOrgTag(tag)) {
							delete tag.props.nodes;
							if (typeof firstNodeIdx === "undefined") {
								firstNodeIdx = i;
								continue;
							}
							ctx.tags[firstNodeIdx].props = mergeObjects(ctx.tags[firstNodeIdx].props, tag.props);
							delete ctx.tags[firstNodeIdx].props.nodes;
							(toRemove ||= /* @__PURE__ */ new Set()).add(i);
						}
					}
					if (toRemove) ctx.tags = ctx.tags.filter((_, i) => !toRemove.has(i));
				}
			}
		};
	}, "schema-org");
}
//#endregion
//#region node_modules/nuxt-schema-org/dist/vendor/schema-org-v3/vue.mjs
function withResolver(input, resolver) {
	return {
		...input,
		_resolver: resolver
	};
}
function provideResolver(input, resolver) {
	const resolvedInput = input || {};
	if (isRef(resolvedInput)) return computed(() => {
		const value = resolvedInput.value;
		return value && typeof value === "object" ? withResolver(value, resolver) : value;
	});
	return withResolver(resolvedInput, resolver);
}
function defineLocalBusiness(input) {
	return provideResolver(input, localBusinessResolver);
}
function defineOrganization(input) {
	return provideResolver(input, organizationResolver);
}
function definePerson(input) {
	return provideResolver(input, personResolver);
}
function defineWebPage(input) {
	return provideResolver(input, webPageResolver);
}
function defineWebSite(input) {
	return provideResolver(input, webSiteResolver);
}
//#endregion
//#region node_modules/site-config-stack/dist/urls.mjs
var FILE_EXT_RE = /\.[0-9a-z]+$/i;
function resolveSitePath(pathOrUrl, options) {
	let path = pathOrUrl;
	if (hasProtocol(pathOrUrl, {
		strict: false,
		acceptRelative: true
	})) path = parseURL(pathOrUrl).pathname;
	const base = withLeadingSlash(options.base || "/");
	if (base !== "/" && path.startsWith(base)) path = path.slice(base.length);
	let origin = withoutTrailingSlash(options.absolute ? options.siteUrl : "");
	if (base !== "/" && origin.endsWith(base)) origin = origin.slice(0, origin.indexOf(base));
	const baseWithOrigin = options.withBase ? withBase(base, origin || "/") : origin;
	const resolvedUrl = withBase(path, baseWithOrigin);
	return path === "/" && !options.withBase ? withTrailingSlash(resolvedUrl) : fixSlashes(options.trailingSlash, resolvedUrl);
}
var fileExtensions = [
	"jpg",
	"jpeg",
	"png",
	"gif",
	"bmp",
	"webp",
	"svg",
	"ico",
	"pdf",
	"doc",
	"docx",
	"xls",
	"xlsx",
	"ppt",
	"pptx",
	"txt",
	"md",
	"markdown",
	"zip",
	"rar",
	"7z",
	"tar",
	"gz",
	"mp3",
	"wav",
	"flac",
	"ogg",
	"opus",
	"m4a",
	"aac",
	"midi",
	"mid",
	"mp4",
	"avi",
	"mkv",
	"mov",
	"wmv",
	"flv",
	"webm",
	"html",
	"css",
	"js",
	"json",
	"xml",
	"tsx",
	"jsx",
	"ts",
	"vue",
	"svelte",
	"xsl",
	"rss",
	"atom",
	"php",
	"py",
	"rb",
	"java",
	"c",
	"cpp",
	"h",
	"go",
	"csv",
	"tsv",
	"sql",
	"yaml",
	"yml",
	"woff",
	"woff2",
	"ttf",
	"otf",
	"eot",
	"exe",
	"msi",
	"apk",
	"ipa",
	"dmg",
	"iso",
	"bin",
	"bat",
	"cmd",
	"sh",
	"env",
	"htaccess",
	"conf",
	"toml",
	"ini",
	"deb",
	"rpm",
	"jar",
	"war",
	"epub",
	"mobi",
	"log",
	"tmp",
	"bak",
	"old",
	"sav"
];
function isPathFile(path) {
	const ext = (path.split("/").pop() || path).match(FILE_EXT_RE)?.[0];
	return !!(ext && fileExtensions.includes(ext.replace(".", "")));
}
function fixSlashes(trailingSlash, pathOrUrl) {
	const $url = parseURL(pathOrUrl);
	if (isPathFile($url.pathname)) return pathOrUrl;
	const fixedPath = trailingSlash ? withTrailingSlash($url.pathname) : withoutTrailingSlash($url.pathname);
	return `${$url.protocol ? `${$url.protocol}//` : ""}${$url.host || ""}${fixedPath}${$url.search || ""}${$url.hash || ""}`;
}
//#endregion
//#region node_modules/nuxt-site-config/dist/runtime/app/composables/getNitroOrigin.js
function getNitroOrigin(e) {
	e = e || useRequestEvent();
	return e?.context?.siteConfigNitroOrigin || "";
}
//#endregion
//#region node_modules/nuxt-site-config/dist/runtime/app/composables/utils.js
function createSitePathResolver(options = {}) {
	const siteConfig = useSiteConfig();
	const nitroOrigin = getNitroOrigin();
	const nuxtBase = useRuntimeConfig().app.baseURL || "/";
	return (path) => {
		return computed(() => resolveSitePath(unref(path), {
			absolute: unref(options.absolute),
			withBase: unref(options.withBase),
			siteUrl: unref(options.canonical) !== false || false ? siteConfig.url : nitroOrigin,
			trailingSlash: siteConfig.trailingSlash,
			base: nuxtBase
		}));
	};
}
function withSiteUrl(path, options = {}) {
	const siteConfig = useSiteConfig();
	const nitroOrigin = getNitroOrigin();
	const base = useRuntimeConfig().app.baseURL || "/";
	return computed(() => {
		return resolveSitePath(unref(path), {
			absolute: true,
			siteUrl: unref(options.canonical) !== false || false ? siteConfig.url : nitroOrigin,
			trailingSlash: siteConfig.trailingSlash,
			base,
			withBase: unref(options.withBase)
		});
	});
}
//#endregion
//#region node_modules/nuxt-schema-org/dist/runtime/app/utils/config.js
function useSchemaOrgConfig() {
	const runtimeConfig = useRuntimeConfig();
	return defu(runtimeConfig["nuxt-schema-org"], { scriptAttributes: {} });
}
//#endregion
//#region node_modules/nuxt-schema-org/dist/runtime/app/composables/useSchemaOrg.js
function useSchemaOrg(input) {
	const config = useSchemaOrgConfig();
	useNuxtApp();
	let nodes = input;
	if (isRef(input)) nodes = toValue(input);
	return useHead$1({ script: [{
		type: "application/ld+json",
		key: "schema-org-graph",
		nodes,
		tagPriority: "high",
		...config.scriptAttributes
	}] });
}
//#endregion
//#region node_modules/nuxt-schema-org/dist/runtime/app/utils/shared.js
function resolvePathDirect(siteConfig, path, options) {
	const nuxtBase = useRuntimeConfig().app.baseURL || "/";
	return resolveSitePath(path, {
		absolute: options.absolute,
		withBase: options.withBase,
		siteUrl: toValue(siteConfig.url),
		trailingSlash: toValue(siteConfig.trailingSlash),
		base: nuxtBase
	});
}
function initPlugin(nuxtApp) {
	initSchemaOrgMeta();
	initSchemaOrgHead(nuxtApp);
}
function initSchemaOrgMeta() {
	const route = useRoute$1();
	const siteConfig = useSiteConfig();
	const resolveUrl = (path) => resolvePathDirect(siteConfig, path, {
		absolute: true,
		withBase: true
	});
	function resolveSchemaOrg() {
		const siteConfigResolved = {};
		for (const key in siteConfig) {
			if (key.startsWith("_")) continue;
			siteConfigResolved[key] = toValue(siteConfig[key]);
			if (typeof siteConfigResolved[key] === "object") for (const k in siteConfigResolved[key]) siteConfigResolved[key][k] = toValue(siteConfigResolved[key][k]);
		}
		return {
			...route.meta?.schemaOrg || {},
			...siteConfigResolved,
			url: toValue(resolveUrl(route.path)),
			host: withTrailingSlash(toValue(resolveUrl("/"))),
			inLanguage: toValue(siteConfigResolved.currentLocale) || toValue(siteConfigResolved.defaultLocale),
			path: route.path
		};
	}
	useHead$1({ templateParams: { schemaOrg: resolveSchemaOrg() } });
}
function initSchemaOrgHead(nuxtApp) {
	const head = injectHead(nuxtApp);
	const config = useSchemaOrgConfig();
	const siteConfig = useSiteConfig();
	const schemaOrgPlugin = UnheadSchemaOrg;
	head.use(schemaOrgPlugin({}, async () => {
		const meta = {};
		await nuxtApp.hooks.callHook("schema-org:meta", meta);
		return meta;
	}, {
		minify: config.minify,
		trailingSlash: siteConfig.trailingSlash
	}));
}
function maybeAddIdentitySchemaOrg() {
	const config = useSchemaOrgConfig();
	const siteConfig = useSiteConfig({ resolveRefs: true });
	if (config.identity || siteConfig.identity) {
		const identity = config.identity || siteConfig.identity;
		let identityPayload = {
			name: () => toValue(siteConfig.name),
			url: () => toValue(siteConfig.url)
		};
		let identityType;
		if (typeof identity !== "string") {
			identityPayload = {
				...identityPayload,
				...identity
			};
			identityType = identity.type;
			delete identityPayload.type;
		} else identityType = identity;
		if (siteConfig.twitter) {
			const id = siteConfig.twitter.startsWith("@") ? siteConfig.twitter.slice(1) : siteConfig.twitter;
			identityPayload.sameAs = [`https://twitter.com/${id}`];
		}
		useSchemaOrg([({
			organization: defineOrganization,
			person: definePerson,
			localbusiness: defineLocalBusiness
		}[identityType?.toLowerCase()] || defineOrganization)(identityPayload)]);
	}
}
//#endregion
//#region node_modules/nuxt-schema-org/dist/runtime/app/plugins/init.js
var init_default = defineNuxtPlugin({
	name: "nuxt-schema-org:init",
	setup(nuxtApp) {
		initPlugin(nuxtApp);
	}
});
//#endregion
//#region node_modules/nuxt-schema-org/dist/runtime/app/plugins/defaults.js
var defaults_default$1 = defineNuxtPlugin({
	name: "nuxt-schema-org:defaults",
	dependsOn: ["nuxt-schema-org:init"],
	setup() {
		if ((/* @__PURE__ */ useError()).value?.error) return;
		const siteConfig = useSiteConfig();
		useSchemaOrg([defineWebSite({
			name: () => toValue(siteConfig.name) || "",
			inLanguage: () => toValue(siteConfig.currentLocale) || "",
			description: () => toValue(siteConfig.description) || ""
		}), defineWebPage()]);
		maybeAddIdentitySchemaOrg();
	}
});
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fnuxt-og-image%2Fcomponents.mjs
var componentNames = [
	{
		"hash": "",
		"pascalName": "BlogPostTakumi",
		"kebabName": "blog-post-takumi",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "takumi",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "BrutalistSatori",
		"kebabName": "brutalist-satori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "DocsTakumi",
		"kebabName": "docs-takumi",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "takumi",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "FrameSatori",
		"kebabName": "frame-satori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "NuxtSatori",
		"kebabName": "nuxt-satori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "NuxtSeoSatori",
		"kebabName": "nuxt-seo-satori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "NuxtSeoTakumi",
		"kebabName": "nuxt-seo-takumi",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "takumi",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "PergelSatori",
		"kebabName": "pergel-satori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "ProductCardTakumi",
		"kebabName": "product-card-takumi",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "takumi",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "SaaSSatori",
		"kebabName": "saa-ssatori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "SimpleBlogSatori",
		"kebabName": "simple-blog-satori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "UnJsSatori",
		"kebabName": "un-js-satori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	},
	{
		"hash": "",
		"pascalName": "WithEmojiSatori",
		"kebabName": "with-emoji-satori",
		"path": "/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/app/components/Templates/Community",
		"category": "community",
		"renderer": "satori",
		"propNames": []
	}
];
//#endregion
//#region node_modules/nuxt-og-image/dist/runtime/shared/urlEncoding.js
var MAX_PATH_LENGTH = 200;
var RE_BASE64_PADDING = /=/g;
var RE_BASE64_PLUS = /\+/g;
var RE_BASE64_SLASH = /\//g;
var RE_UNDERSCORE = /_/g;
var RE_PERCENT20 = /%20/g;
var RE_NON_ASCII = /[^\u0000-\u007F]/;
var RE_WINDOWS_RESERVED_FILENAME_CHARACTERS = /[<>:"/\\|?*\u0000-\u001F]/;
var PARAM_TO_ALIAS = Object.fromEntries(Object.entries({
	w: "width",
	h: "height",
	c: "component",
	em: "emojis",
	k: "key",
	a: "alt",
	u: "url",
	cache: "cacheMaxAgeSeconds",
	p: "_path",
	q: "_query",
	ch: "_componentHash"
}).map(([alias, param]) => [param, alias]));
var COMPLEX_PARAMS = /* @__PURE__ */ new Set([
	"satori",
	"resvg",
	"sharp",
	"screenshot",
	"takumi",
	"fonts",
	"_query",
	"_path"
]);
function b64Encode(str) {
	let encoded;
	if (typeof btoa === "function") {
		const utf8 = new TextEncoder().encode(str);
		const binary = String.fromCharCode(...utf8);
		encoded = btoa(binary);
	} else encoded = Buffer.from(str, "utf8").toString("base64");
	return encoded.replace(RE_BASE64_PADDING, "").replace(RE_BASE64_PLUS, "-").replace(RE_BASE64_SLASH, "~");
}
function simpleHash(str) {
	let hash = 0;
	for (let i = 0; i < str.length; i++) {
		const char = str.charCodeAt(i);
		hash = (hash << 5) - hash + char;
		hash = hash & hash;
	}
	return Math.abs(hash).toString(36);
}
function hashOgImageOptions(options, componentHash, version) {
	const { _path, _hash, ...hashableOptions } = options;
	return simpleHash(JSON.stringify(hashableOptions));
}
function encodeOgImageParams(options, defaults) {
	const parts = [];
	const flattened = {};
	for (const [key, value] of Object.entries(options)) if (key === "props" && typeof value === "object") for (const [propKey, propValue] of Object.entries(value)) {
		if (propValue === void 0 || propValue === null) continue;
		if (typeof propValue === "string" || typeof propValue === "number" || typeof propValue === "boolean") flattened[propKey] = propValue;
		else {
			flattened.props = flattened.props || {};
			flattened.props[propKey] = propValue;
		}
	}
	else flattened[key] = value;
	for (const [key, value] of Object.entries(flattened)) {
		if (value === void 0 || value === null || value === "") continue;
		if (key === "extension" || key === "socialPreview") continue;
		if (key === "_path" && value === "/") continue;
		if (key === "_query" && typeof value === "object" && Object.keys(value).length === 0) continue;
		if (defaults && key in defaults && defaults[key] === value && key !== "component") continue;
		const alias = PARAM_TO_ALIAS[key] || key;
		if (COMPLEX_PARAMS.has(key)) {
			const json = JSON.stringify(value);
			if (json === "{}") continue;
			const b64 = b64Encode(json);
			parts.push(`${alias}_${b64}`);
		} else if (typeof value === "object") {
			const json = JSON.stringify(value);
			if (json === "{}") continue;
			const b64 = b64Encode(json);
			parts.push(`${alias}_${b64}`);
		} else {
			const str = String(value);
			if (RE_NON_ASCII.test(str)) parts.push(`${alias}_~${b64Encode(str)}`);
			else {
				const escaped = str.startsWith("~") ? `~${str}` : str;
				const encoded = encodeURIComponent(escaped.replace(RE_UNDERSCORE, "__")).replace(RE_PERCENT20, "+");
				if (encoded.includes("%") || RE_WINDOWS_RESERVED_FILENAME_CHARACTERS.test(str)) parts.push(`${alias}_~${b64Encode(str)}`);
				else parts.push(`${alias}_${encoded}`);
			}
		}
	}
	return parts.join(",");
}
function buildOgImageUrl(options, extension = "png", isStatic = false, defaults, secret) {
	const encoded = encodeOgImageParams(options, defaults);
	const prefix = isStatic ? "/_og/s" : "/_og/d";
	if (isStatic && (encoded.length > MAX_PATH_LENGTH || encoded.includes("%"))) {
		const hash = hashOgImageOptions(options);
		return {
			url: `${prefix}/o_${hash}.${extension}`,
			hash
		};
	}
	const segment = encoded || "default";
	return { url: `${prefix}/${secret && !isStatic ? `${segment},s_${signEncodedParams(segment, secret)}` : segment}.${extension}` };
}
function signEncodedParams(encoded, secret) {
	return digest(`${secret}:${encoded}`).slice(0, 16);
}
//#endregion
//#region node_modules/nuxt-og-image/dist/runtime/shared.js
var RE_KEBAB_CASE = /-([a-z])/g;
function generateMeta(url, resolvedOptions) {
	const key = resolvedOptions.key || "og";
	const isTwitterOnly = key === "twitter";
	const includeTwitter = key === "og" || key === "twitter";
	const meta = [];
	if (includeTwitter) {
		meta.push({
			name: "twitter:card",
			content: "summary_large_image"
		});
		meta.push({
			name: "twitter:image",
			content: url
		});
		meta.push({
			name: "twitter:image:src",
			content: url
		});
	}
	if (!isTwitterOnly) {
		meta.push({
			property: "og:image",
			content: url
		});
		meta.push({
			property: "og:image:type",
			content: () => `image/${getExtension(toValue(url)) || resolvedOptions.extension}`
		});
	}
	if (resolvedOptions.width) {
		if (!isTwitterOnly) meta.push({
			property: "og:image:width",
			content: resolvedOptions.width
		});
		if (includeTwitter) meta.push({
			name: "twitter:image:width",
			content: resolvedOptions.width
		});
	}
	if (resolvedOptions.height) {
		if (!isTwitterOnly) meta.push({
			property: "og:image:height",
			content: resolvedOptions.height
		});
		if (includeTwitter) meta.push({
			name: "twitter:image:height",
			content: resolvedOptions.height
		});
	}
	if (resolvedOptions.alt) {
		if (!isTwitterOnly) meta.push({
			property: "og:image:alt",
			content: resolvedOptions.alt
		});
		if (includeTwitter) meta.push({
			name: "twitter:image:alt",
			content: resolvedOptions.alt
		});
	}
	return meta;
}
function isInternalRoute(path) {
	return path.startsWith("/_") || path.startsWith("@");
}
function filterIsOgImageOption(key) {
	return [
		"url",
		"extension",
		"width",
		"height",
		"alt",
		"props",
		"renderer",
		"component",
		"emojis",
		"_query",
		"_hash",
		"fonts",
		"satori",
		"resvg",
		"sharp",
		"screenshot",
		"takumi",
		"cacheMaxAgeSeconds",
		"cacheKey",
		"key"
	].includes(key);
}
function separateProps(options, ignoreKeys = []) {
	options = options || {};
	const _props = defu(options.props, Object.fromEntries(Object.entries({ ...options }).filter(([k]) => !filterIsOgImageOption(k) && !ignoreKeys.includes(k))));
	const props = {};
	Object.entries(_props).forEach(([key, val]) => {
		props[key.replace(RE_KEBAB_CASE, (g) => String(g[1]).toUpperCase())] = val;
	});
	const result = Object.fromEntries(Object.entries({ ...options }).filter(([k]) => filterIsOgImageOption(k) || ignoreKeys.includes(k)));
	if (Object.keys(props).length > 0) result.props = props;
	return result;
}
function withoutQuery(path) {
	return path.split("?")[0];
}
function getExtension(path) {
	path = withoutQuery(path);
	const lastSegment = path.split("/").pop() || path;
	const extension = lastSegment.split(".").pop() || lastSegment;
	if (extension === "jpg") return "jpeg";
	return extension;
}
var RE_RENDERER_SUFFIX = /(Satori|Browser|Takumi)$/;
function createOgImageMeta(src, input, ssrContext, pagePath, head) {
	const ogImageConfig = useOgImageRuntimeConfig();
	const { defaults } = ogImageConfig;
	const resolvedOptions = separateProps(defu(input, defaults));
	resolvedOptions.key = resolvedOptions.key || "og";
	const payloads = ssrContext._ogImagePayloads || [];
	const currentPayloadIdx = payloads.findIndex(([k]) => k === resolvedOptions.key);
	const _input = separateProps(defu(input, currentPayloadIdx >= 0 ? payloads[currentPayloadIdx][1] : {}));
	if (!src && !input.url && !resolvedOptions.url) return;
	const basePath = "/";
	if (currentPayloadIdx === -1) payloads.push([
		resolvedOptions.key,
		_input,
		basePath
	]);
	else payloads[currentPayloadIdx] = [
		resolvedOptions.key,
		_input,
		basePath
	];
	const baseURL = useRuntimeConfig().app.baseURL;
	ssrContext._ogImageInstance?.dispose();
	ssrContext._ogImageInstance = useHead$1({ meta() {
		const finalPayload = ssrContext._ogImagePayloads || [];
		return finalPayload.flatMap(([_, options, payloadBasePath]) => {
			const opts = {
				...options,
				props: { ...options.props }
			};
			const rawComponentName = opts.component || componentNames?.[0]?.pascalName;
			const resolvedComponentName = rawComponentName ? resolveComponentName(rawComponentName) : void 0;
			(resolvedComponentName ? componentNames?.find((c) => c.pascalName === resolvedComponentName || c.kebabName === resolvedComponentName) : void 0)?.propNames;
			const extension = opts.extension || defaults?.extension || "png";
			const isStatic = false;
			const urlOpts = {
				...opts,
				_path: payloadBasePath
			};
			const componentName = opts.component || componentNames?.[0]?.pascalName;
			const component = componentNames?.find((c) => c.pascalName === componentName || c.kebabName === componentName);
			if (component?.hash) urlOpts._componentHash = component.hash;
			const result = buildOgImageUrl(urlOpts, extension, isStatic, defaults, ogImageConfig.security?.secret || void 0);
			if (result.hash) {
				opts._hash = result.hash;
				options._hash = result.hash;
			}
			const resolvedUrl = joinURL("/", baseURL, result.url);
			const finalUrl = opts._query && Object.keys(opts._query).length ? withQuery(resolvedUrl, { _query: opts._query }) : resolvedUrl;
			return generateMeta(finalUrl, opts);
		});
	} }, {
		processTemplateParams: true,
		tagPriority: 35
	});
	ssrContext._ogImagePayloads = payloads;
}
function resolveComponentName(component) {
	component = component || componentNames?.[0]?.pascalName;
	if (component && componentNames) {
		const originalName = component;
		const normalizedName = originalName.split(".").map((s, i) => i === 0 ? s : s.charAt(0).toUpperCase() + s.slice(1)).join("");
		const inputBase = normalizedName.replace(RE_RENDERER_SUFFIX, "");
		for (const component2 of componentNames) {
			if (component2.pascalName === normalizedName) return component2.pascalName;
			const basePascalName = component2.pascalName.replace(RE_RENDERER_SUFFIX, "");
			if (basePascalName === originalName || basePascalName === inputBase) return component2.pascalName;
			for (const { prefix, overlapWord } of [
				{
					prefix: "OgImageCommunity",
					overlapWord: "Community"
				},
				{
					prefix: "OgImageTemplate",
					overlapWord: "Template"
				},
				{
					prefix: "OgImage",
					overlapWord: "Image"
				}
			]) {
				if (!basePascalName.startsWith(prefix)) continue;
				const withoutPrefix = basePascalName.slice(prefix.length);
				if (withoutPrefix === originalName || withoutPrefix === inputBase) return component2.pascalName;
				if (withoutPrefix && withoutPrefix !== overlapWord) {
					const withOverlap = overlapWord + withoutPrefix;
					if (withOverlap === originalName || withOverlap === inputBase) return component2.pascalName;
				}
				break;
			}
		}
	}
	return component;
}
function getOgImagePath(_pagePath, _options) {
	const { app, defaults, security } = useOgImageRuntimeConfig();
	const baseURL = app.baseURL;
	const extension = _options?.extension || defaults?.extension || "png";
	const isStatic = false;
	const options = {
		..._options,
		_path: _pagePath
	};
	const componentName = _options?.component || componentNames?.[0]?.pascalName;
	const component = componentNames?.find((c) => c.pascalName === componentName || c.kebabName === componentName);
	if (component?.hash) options._componentHash = component.hash;
	const result = buildOgImageUrl(options, extension, isStatic, defaults, security?.secret || void 0);
	return {
		path: joinURL("/", baseURL, result.url),
		hash: result.hash
	};
}
function useOgImageRuntimeConfig() {
	const event = useRequestEvent();
	const c = event ? useRuntimeConfig() : useRuntimeConfig();
	const serverCfg = c["nuxt-og-image"] || {};
	const merged = {
		defaults: {},
		...c.public?.["nuxt-og-image"] || {},
		...serverCfg
	};
	const overrideSecret = c.ogImage?.secret;
	if (overrideSecret) merged.security = {
		...merged.security || {},
		secret: overrideSecret
	};
	merged.app = { baseURL: c.app.baseURL };
	return merged;
}
var ogImageCanonicalUrls = defineNuxtPlugin((nuxtApp) => {
	nuxtApp.hooks.hook("app:rendered", async (ctx) => {
		const { ssrContext } = ctx;
		const e = useRequestEvent();
		const path = parseURL(e?.path || "").pathname;
		if (isInternalRoute(path)) return;
		ssrContext?.head.use(plugins_exports.TemplateParamsPlugin);
		ssrContext?.head.use({
			key: "nuxt-og-image:overrides-and-canonical-urls",
			hooks: { "tags:afterResolve": (ctx2) => {
				let title = "";
				let description = "";
				for (const tag of ctx2.tags) {
					if (tag.tag === "title" && tag.textContent) title = tag.textContent;
					else if (tag.tag === "meta" && tag.props.name === "description") description = tag.props.content || "";
					if (title && description) break;
				}
				for (const tag of ctx2.tags) if (tag.tag === "meta" && (tag.props.property === "og:image" || ["twitter:image:src", "twitter:image"].includes(tag.props.name || ""))) {
					if (!tag.props.content) {
						tag.props = {};
						continue;
					}
					tag.props.content = tag.props.content.replaceAll("%title", title).replaceAll("%description", description).replaceAll(" ", "+");
					if (!tag.props.content?.startsWith("https")) nuxtApp.runWithContext(() => {
						tag.props.content = toValue(withSiteUrl(tag.props.content || "", {
							withBase: true,
							canonical: true
						}));
					});
				}
			} }
		});
	});
});
var routeRuleOgImage = defineNuxtPlugin((nuxtApp) => {
	nuxtApp.hooks.hook("app:rendered", async (ctx) => {
		const { ssrContext } = ctx;
		const e = useRequestEvent();
		const path = parseURL(e?.path || "").pathname;
		if (isInternalRoute(path)) return;
		let routeRules = createNitroRouteRuleMatcher(ssrContext?.runtimeConfig || {})(path).ogImage;
		if (typeof routeRules === "undefined") return;
		if (routeRules === false) {
			nuxtApp.ssrContext._ogImageInstance?.dispose();
			nuxtApp.ssrContext._ogImageDevtoolsInstance?.dispose();
			nuxtApp.ssrContext._ogImageInstance = void 0;
			nuxtApp.ssrContext._ogImagePayloads = [];
			return;
		}
		routeRules = defu(nuxtApp.ssrContext?.event?.context._nitro?.routeRules?.ogImage, routeRules);
		const { path: src, hash } = getOgImagePath(ssrContext.url, routeRules);
		if (hash) routeRules._hash = hash;
		createOgImageMeta(src, routeRules, nuxtApp.ssrContext);
	});
});
//#endregion
//#region node_modules/nuxt-og-image/dist/runtime/app/plugins/og-image-canonical-urls.server.js
var og_image_canonical_urls_server_default = defineNuxtPlugin((nuxtApp) => ogImageCanonicalUrls(nuxtApp));
//#endregion
//#region node_modules/nuxt-og-image/dist/runtime/app/plugins/route-rule-og-image.server.js
var route_rule_og_image_server_default = defineNuxtPlugin((nuxtApp) => routeRuleOgImage(nuxtApp));
//#endregion
//#region node_modules/@nuxtjs/robots/dist/runtime/app/plugins/robot-meta.server.js
var robot_meta_server_default = defineNuxtPlugin({ setup() {
	const event = useRequestEvent();
	const ctx = event?.context?.robots;
	event?.context?.robotsProduction;
	if (!ctx) return;
	useHead$1({ meta: [{
		"name": "robots",
		"content": () => ctx.rule || "",
		"data-hint": () => void 0,
		"data-production-content": () => void 0
	}] });
} });
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseA.vue?nuxt_component=async&nuxt_component_name=ProseA&nuxt_component_export=default
var ProseA_default = defineAsyncComponent(() => import('../build/ProseA-C0X3iUrq.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseBlockquote.vue?nuxt_component=async&nuxt_component_name=ProseBlockquote&nuxt_component_export=default
var ProseBlockquote_default = defineAsyncComponent(() => import('../build/ProseBlockquote-LjcLtoSK.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseCode.vue?nuxt_component=async&nuxt_component_name=ProseCode&nuxt_component_export=default
var ProseCode_default = defineAsyncComponent(() => import('../build/ProseCode-Dpj0sGeo.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseEm.vue?nuxt_component=async&nuxt_component_name=ProseEm&nuxt_component_export=default
var ProseEm_default = defineAsyncComponent(() => import('../build/ProseEm-CwISPdvR.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseH1.vue?nuxt_component=async&nuxt_component_name=ProseH1&nuxt_component_export=default
var ProseH1_default = defineAsyncComponent(() => import('../build/ProseH1-BUtLBoYE.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseH2.vue?nuxt_component=async&nuxt_component_name=ProseH2&nuxt_component_export=default
var ProseH2_default = defineAsyncComponent(() => import('../build/ProseH2-Dw870U8h.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseH3.vue?nuxt_component=async&nuxt_component_name=ProseH3&nuxt_component_export=default
var ProseH3_default = defineAsyncComponent(() => import('../build/ProseH3-DDCzFT3x.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseH4.vue?nuxt_component=async&nuxt_component_name=ProseH4&nuxt_component_export=default
var ProseH4_default = defineAsyncComponent(() => import('../build/ProseH4-CtEst1h6.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseH5.vue?nuxt_component=async&nuxt_component_name=ProseH5&nuxt_component_export=default
var ProseH5_default = defineAsyncComponent(() => import('../build/ProseH5-CGm219MS.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseH6.vue?nuxt_component=async&nuxt_component_name=ProseH6&nuxt_component_export=default
var ProseH6_default = defineAsyncComponent(() => import('../build/ProseH6-BCSEdQUb.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseHr.vue?nuxt_component=async&nuxt_component_name=ProseHr&nuxt_component_export=default
var ProseHr_default = defineAsyncComponent(() => import('../build/ProseHr-qNrvTGXi.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseImg.vue?nuxt_component=async&nuxt_component_name=ProseImg&nuxt_component_export=default
var ProseImg_default = defineAsyncComponent(() => import('../build/ProseImg-_c7WqUWR.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseLi.vue?nuxt_component=async&nuxt_component_name=ProseLi&nuxt_component_export=default
var ProseLi_default = defineAsyncComponent(() => import('../build/ProseLi-DTWtDpl6.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseOl.vue?nuxt_component=async&nuxt_component_name=ProseOl&nuxt_component_export=default
var ProseOl_default = defineAsyncComponent(() => import('../build/ProseOl-CfMesdaK.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseP.vue?nuxt_component=async&nuxt_component_name=ProseP&nuxt_component_export=default
var ProseP_default = defineAsyncComponent(() => import('../build/ProseP-kT6L_ME0.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProsePre.vue?nuxt_component=async&nuxt_component_name=ProsePre&nuxt_component_export=default
var ProsePre_default = defineAsyncComponent(() => import('../build/ProsePre-D3dmosj4.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseScript.vue?nuxt_component=async&nuxt_component_name=ProseScript&nuxt_component_export=default
var ProseScript_default = defineAsyncComponent(() => import('../build/ProseScript-CrMcIRJy.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseStrong.vue?nuxt_component=async&nuxt_component_name=ProseStrong&nuxt_component_export=default
var ProseStrong_default = defineAsyncComponent(() => import('../build/ProseStrong-CtXSZmkF.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseTable.vue?nuxt_component=async&nuxt_component_name=ProseTable&nuxt_component_export=default
var ProseTable_default = defineAsyncComponent(() => import('../build/ProseTable-CJHatjMn.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseTbody.vue?nuxt_component=async&nuxt_component_name=ProseTbody&nuxt_component_export=default
var ProseTbody_default = defineAsyncComponent(() => import('../build/ProseTbody-C6ytnxAL.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseTd.vue?nuxt_component=async&nuxt_component_name=ProseTd&nuxt_component_export=default
var ProseTd_default = defineAsyncComponent(() => import('../build/ProseTd-i2919mSg.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseTh.vue?nuxt_component=async&nuxt_component_name=ProseTh&nuxt_component_export=default
var ProseTh_default = defineAsyncComponent(() => import('../build/ProseTh-BOCJHC29.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseThead.vue?nuxt_component=async&nuxt_component_name=ProseThead&nuxt_component_export=default
var ProseThead_default = defineAsyncComponent(() => import('../build/ProseThead-BOZ24CBC.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseTr.vue?nuxt_component=async&nuxt_component_name=ProseTr&nuxt_component_export=default
var ProseTr_default = defineAsyncComponent(() => import('../build/ProseTr-wpGYe4I-.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseUl.vue?nuxt_component=async&nuxt_component_name=ProseUl&nuxt_component_export=default
var ProseUl_default = defineAsyncComponent(() => import('../build/ProseUl-BJCKMnd6.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region node_modules/@nuxt/icon/dist/runtime/components/index.js?nuxt_component=async&nuxt_component_name=Icon&nuxt_component_export=default
var components_default = defineAsyncComponent(() => import('../build/components-Dyijft4_.mjs').then((r) => r["default"] || r.default || r));
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fcomponents.plugin.mjs
var lazyGlobalComponents = [
	["ProseA", ProseA_default],
	["ProseBlockquote", ProseBlockquote_default],
	["ProseCode", ProseCode_default],
	["ProseEm", ProseEm_default],
	["ProseH1", ProseH1_default],
	["ProseH2", ProseH2_default],
	["ProseH3", ProseH3_default],
	["ProseH4", ProseH4_default],
	["ProseH5", ProseH5_default],
	["ProseH6", ProseH6_default],
	["ProseHr", ProseHr_default],
	["ProseImg", ProseImg_default],
	["ProseLi", ProseLi_default],
	["ProseOl", ProseOl_default],
	["ProseP", ProseP_default],
	["ProsePre", ProsePre_default],
	["ProseScript", ProseScript_default],
	["ProseStrong", ProseStrong_default],
	["ProseTable", ProseTable_default],
	["ProseTbody", ProseTbody_default],
	["ProseTd", ProseTd_default],
	["ProseTh", ProseTh_default],
	["ProseThead", ProseThead_default],
	["ProseTr", ProseTr_default],
	["ProseUl", ProseUl_default],
	["Icon", components_default]
];
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fcomponents_plugin_default = defineNuxtPlugin({
	name: "nuxt:global-components",
	setup(nuxtApp) {
		for (const [name, component] of lazyGlobalComponents) {
			nuxtApp.vueApp.component(name, component);
			nuxtApp.vueApp.component("Lazy" + name, component);
		}
	}
});
//#endregion
//#region node_modules/@nuxt/icon/dist/runtime/plugin.js
var plugin_default = defineNuxtPlugin({
	name: "@nuxt/icon",
	setup() {
		const configs = useRuntimeConfig();
		const options = useAppConfig().icon;
		const requestFetch = useRequestFetch();
		const nativeFetch = requestFetch.native;
		_api.setFetch((input, init) => {
			const nitroFetch = globalThis.$fetch?.native;
			return (nativeFetch || nitroFetch || globalThis.fetch)(input, init);
		});
		const resources = [];
		if (options.provider === "server") {
			const baseURL = configs.app?.baseURL?.replace(/\/$/, "") ?? "";
			resources.push(baseURL + (options.localApiEndpoint || "/api/_nuxt_icon"));
			if (options.fallbackToApi === true || options.fallbackToApi === "client-only") resources.push(options.iconifyApiEndpoint);
		} else if (options.provider === "none") _api.setFetch(() => Promise.resolve(new Response()));
		else resources.push(options.iconifyApiEndpoint);
		async function customIconLoader(icons, prefix) {
			try {
				const data = await requestFetch(resources[0] + "/" + prefix + ".json", { query: { icons: icons.join(",") } });
				if (!data || data.prefix !== prefix || !data.icons) throw new Error("Invalid data" + JSON.stringify(data));
				return data;
			} catch (e) {
				console.error("Failed to load custom icons", e);
				return null;
			}
		}
		addAPIProvider("", { resources });
		for (const prefix of options.customCollections || []) if (prefix) setCustomIconsLoader(customIconLoader, prefix);
	}
});
var plugin = defineNuxtPlugin(async () => {
	return;
});
//#endregion
//#region node_modules/nuxt-seo-utils/dist/runtime/app/plugins/1.absoluteImageUrls.server.js
var _1_absoluteImageUrls_server_default = defineNuxtPlugin({
	enforce: "post",
	setup() {
		const head = injectHead();
		if (!head) return;
		const resolver = createSitePathResolver({
			withBase: true,
			absolute: true,
			canonical: true
		});
		head.use({
			key: "absoluteImageUrls",
			hooks: { "tags:resolve": ({ tags }) => {
				for (const tag of tags) {
					if (tag.tag !== "meta") continue;
					if (tag.props.property !== "og:image:url" && tag.props.property !== "og:image" && tag.props.name !== "twitter:image" && tag.props.name !== "twitter:image:src") continue;
					if (typeof tag.props.content !== "string" || !tag.props.content.trim() || tag.props.content.startsWith("http") || tag.props.content.startsWith("//")) continue;
					tag.props.content = unref(resolver(tag.props.content));
				}
			} }
		});
	}
});
//#endregion
//#region node_modules/nuxt-seo-utils/dist/runtime/app/plugins/0.routeRules.js
function parseRouteRuleState(context) {
	const rules = context._nitro?.routeRules;
	return {
		head: rules?.head,
		seoMeta: rules?.seoMeta
	};
}
var _0_routeRules_default = defineNuxtPlugin({
	enforce: "post",
	env: { islands: false },
	setup() {
		const { tagPriority } = useRuntimeConfig().public["seo-utils"];
		const routeRuleState = useState("nuxt-seo-utils:routeRules", () => null);
		routeRuleState.value = parseRouteRuleState(useRequestEvent()?.context);
		if (routeRuleState.value) {
			const { head: headInput, seoMeta } = routeRuleState.value;
			if (headInput) useHead$1(headInput);
			if (seoMeta) useSeoMeta$1(seoMeta, { tagPriority });
		}
	}
});
//#endregion
//#region node_modules/nuxt-seo-utils/dist/runtime/app/logic/applyDefaults.js
var LOCALE_UNDERSCORE_RE = /_/g;
function applyDefaults() {
	const siteConfig = useSiteConfig({ resolveRefs: false });
	const resolveCurrentLocale = () => {
		return (toValue(siteConfig.currentLocale) || toValue(siteConfig.defaultLocale) || "en").replace(LOCALE_UNDERSCORE_RE, "-");
	};
	injectHead().use(plugins_exports.TemplateParamsPlugin);
	const { canonicalQueryWhitelist, canonicalLowercase, tagPriority, separator, titleSeparator } = useRuntimeConfig().public["seo-utils"];
	const route = useRoute$1();
	const resolveUrl = createSitePathResolver({
		withBase: true,
		absolute: true
	});
	const err = /* @__PURE__ */ useError();
	const resolveSeparator = () => toValue(siteConfig.separator) || separator || toValue(siteConfig.titleSeparator) || titleSeparator;
	const resolveTitleSeparator = () => toValue(siteConfig.titleSeparator) || titleSeparator || toValue(siteConfig.separator) || separator;
	const canonicalUrl = computed(() => {
		if (err.value) return false;
		const { query } = route;
		let url = resolveUrl(route.path || "/").value || route.path;
		if (canonicalLowercase) try {
			url = url.toLocaleLowerCase(resolveCurrentLocale());
		} catch {
			url = url.toLowerCase();
		}
		const filteredQuery = Object.fromEntries(Object.entries(query).filter(([key]) => canonicalQueryWhitelist.includes(key)).sort(([a], [b]) => a.localeCompare(b)));
		return {
			rel: "canonical",
			href: Object.keys(filteredQuery).length ? `${url}?${stringifyQuery(filteredQuery)}` : url
		};
	});
	const minimalPriority = { tagPriority: "low" };
	const seoMetaPriority = { tagPriority };
	useHead$1({
		htmlAttrs: { lang: resolveCurrentLocale },
		templateParams: {
			site: () => siteConfig,
			siteName: () => siteConfig.name,
			separator: resolveSeparator,
			titleSeparator: resolveTitleSeparator
		},
		titleTemplate: () => err.value ? "%s" : "%s %separator %siteName",
		link: [() => canonicalUrl.value]
	}, minimalPriority);
	useSeoMeta$1({ ogLocale: () => {
		const locale = resolveCurrentLocale();
		if (locale) {
			const l = locale.replace("-", "_");
			if (l.includes("_")) return l;
		}
		return false;
	} }, minimalPriority);
	const seoMeta = {
		ogType: "website",
		ogUrl: () => {
			const url = canonicalUrl.value;
			return url ? url.href : false;
		},
		ogSiteName: siteConfig.name
	};
	if (siteConfig.description) useSeoMeta$1({ description: siteConfig.description }, minimalPriority);
	if (siteConfig.twitter) {
		const id = siteConfig.twitter.startsWith("@") ? siteConfig.twitter : `@${siteConfig.twitter}`;
		seoMeta.twitterCreator = id;
		seoMeta.twitterSite = id;
	}
	useSeoMeta$1(seoMeta, seoMetaPriority);
}
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fplugins.server.mjs
var virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fplugins_server_default = [
	payloadPlugin,
	_0_siteConfig_default,
	plugin$4,
	plugin$3,
	plugin$2,
	plugin$1,
	siteConfig_default,
	inferSeoMetaPlugin_default,
	titles_default,
	init_default,
	defaults_default$1,
	og_image_canonical_urls_server_default,
	route_rule_og_image_server_default,
	robot_meta_server_default,
	virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fcomponents_plugin_default,
	plugin_default,
	plugin,
	_1_absoluteImageUrls_server_default,
	_0_routeRules_default,
	defineNuxtPlugin({
		name: "nuxt-seo:defaults",
		order: 999,
		env: { islands: false },
		setup() {
			applyDefaults();
		}
	})
];
//#endregion
//#region node_modules/nuxt/dist/app/components/route-provider.js
var defineRouteProvider = (name = "RouteProvider") => defineComponent({
	name,
	props: {
		route: {
			type: Object,
			required: true
		},
		vnode: Object,
		vnodeRef: Object,
		renderKey: String,
		trackRootNodes: Boolean,
		routeRecord: Object
	},
	setup(props) {
		const previousKey = props.renderKey;
		const previousRoute = props.route;
		const route = {};
		for (const key in props.route) Object.defineProperty(route, key, {
			get: () => previousKey === props.renderKey ? props.route[key] : previousRoute[key],
			enumerable: true
		});
		provide(PageRouteSymbol, shallowReactive(route));
		return () => {
			if (!props.vnode) return props.vnode;
			return h(props.vnode, { ref: props.vnodeRef });
		};
	}
});
var RouteProvider = defineRouteProvider();
//#endregion
//#region node_modules/nuxt/dist/pages/runtime/page.js
var page_default = defineComponent({
	name: "NuxtPage",
	inheritAttrs: false,
	props: {
		name: { type: String },
		transition: {
			type: [Boolean, Object],
			default: void 0
		},
		keepalive: {
			type: [Boolean, Object],
			default: void 0
		},
		route: { type: Object },
		pageKey: {
			type: [Function, String],
			default: null
		}
	},
	setup(props, { attrs, slots, expose }) {
		const nuxtApp = useNuxtApp();
		const pageRef = ref();
		inject(PageRouteSymbol, null);
		expose({ pageRef });
		inject(LayoutMetaSymbol, null);
		nuxtApp.deferHydration();
		return () => {
			return h(RouterView, {
				name: props.name,
				route: props.route,
				...attrs
			}, { default: markStableSlot((routeProps) => {
				return h(Suspense, { suspensible: true }, { default() {
					return h(RouteProvider, {
						vnode: slots.default ? normalizeSlot(slots.default, routeProps) : routeProps.Component,
						route: routeProps.route,
						vnodeRef: pageRef
					});
				} });
			}) });
		};
	}
});
function markStableSlot(fn) {
	const wrapped = ((routeProps) => {
		const result = fn(routeProps);
		if (Array.isArray(result)) return result;
		if (result == null || !isVNode(result)) return [createCommentVNode()];
		return [result];
	});
	wrapped._n = true;
	return wrapped;
}
function normalizeSlot(slot, data) {
	const slotContent = slot(data);
	return slotContent.length === 1 ? h(slotContent[0]) : h(Fragment, void 0, slotContent);
}
var translations = {
	es: {
		htmlLang: "es",
		articles: {
			title: "Artículos",
			intro: "Notas sobre geología, exploración, cartografía e inteligencia artificial.",
			all: "Todos",
			empty: "Todavía no hay artículos publicados.",
			error: "No se pudieron cargar los artículos. Inténtalo de nuevo en unos minutos.",
			back: "Volver a los artículos",
			categories: {
				geology: "Geología",
				exploration: "Exploración mineral",
				gis: "SIG y cartografía",
				ai: "Inteligencia artificial",
				news: "Noticias"
			}
		},
		nav: {
			articles: "Artículos",
			areas: "Especialidades",
			ia: "IA & ML",
			maps: "Mapas",
			journey: "Trayectoria",
			publications: "Publicaciones",
			contact: "Contacto",
			hire: "Contratar"
		},
		hero: {
			kicker: "Geóloga · MSc · Especialista GIS",
			availability: "Disponible para proyectos de geología y GIS",
			titlePre: "De la roca al",
			titleAccent: "mapa",
			titlePost: ".",
			lead: "Soy Miriela Ulloa Santana, geóloga con más de dos décadas de experiencia internacional en cartografía geológica, recursos minerales y sistemas de información geográfica. He trabajado en Cuba, Chile, Guyana y Brasil: desde la cartografía geológica nacional a escala 1:100 000 hasta la gestión de bases de datos de yacimientos y el análisis espacial para la exploración minera.",
			ctaPrimary: "Explora mi trabajo",
			ctaSecondary: "Hablemos de tu proyecto",
			scroll: "Descubre más",
			chip1: "Cartografía digital",
			chip2: "Bases de datos geológicas",
			chip3: "Modelado de depósitos",
			chip4: "Análisis espacial",
			imageCaption: "Trabajo de campo y cartografía geológica"
		},
		stats: [
			{
				value: "+20",
				label: "años de experiencia"
			},
			{
				value: "4",
				label: "países · Cuba, Chile, Guyana, Brasil"
			},
			{
				value: "1:100 000",
				label: "escala de cartografía geológica nacional"
			},
			{
				value: "5",
				label: "publicaciones técnicas y científicas"
			}
		],
		tools: {
			kicker: "Caja de herramientas",
			title: "Las herramientas detrás de mi trabajo",
			intro: "Este sitio reúne la forma en que aplico la tecnología a proyectos geológicos reales: de la libreta de campo al mapa final y a la base de datos institucional.",
			items: [
				{
					name: "QGIS · ArcGIS",
					copy: "Cartografía temática, análisis espacial, georreferenciación y publicación de mapas de calidad editorial."
				},
				{
					name: "Micromine",
					copy: "Modelado geológico y de cuerpos mineralizados, integración de sondajes e interpretación de recursos."
				},
				{
					name: "Geoscience ANALYST",
					copy: "Visualización e integración 3D de datos geológicos, geoquímicos y geofísicos."
				},
				{
					name: "Excel · Access",
					copy: "Compilación, normalización y administración de bases de datos geológicas y mineras."
				},
				{
					name: "Trabajo de campo",
					copy: "Cartografía de afloramientos, columnas estratigráficas, muestreo y descripción de testigos."
				},
				{
					name: "Documentación técnica",
					copy: "Informes, artículos científicos, manuales de sistemas y fichas normalizadas de yacimientos."
				}
			],
			stripLabel: "Geología · Datos · Mapas",
			stripItems: [
				"Cartografía geológica",
				"GIS",
				"Yacimientos minerales",
				"QGIS",
				"Micromine",
				"Exploración",
				"Metalogenia",
				"Bases de datos",
				"Análisis espacial",
				"Geoscience ANALYST",
				"Remote sensing",
				"Recursos minerales"
			]
		},
		ways: {
			kicker: "Tres formas de trabajar",
			title: "Cómo trabajar conmigo",
			intro: "Geóloga senior disponible para empleo, consultoría o proyectos puntuales. Llevo rigor de servicio geológico nacional a cada entrega: datos verificados, mapas limpios y documentación clara.",
			miniTitle: "Formas de colaborar",
			imageCaption: "Testigos de perforación: el registro físico del subsuelo.",
			items: [
				{
					num: "01",
					title: "Cartografía y mapeo geológico",
					copy: "Para proyectos que necesitan cartografía de campo confiable y planos geológico-mineros actualizados.",
					points: [
						"Cartografía geológica de campo y de detalle",
						"Actualización de planos y planes geológico-mineros",
						"Secciones, columnas y cortes geológicos",
						"Interpretación estructural y litológica"
					]
				},
				{
					num: "02",
					title: "GIS, cartografía digital y bases de datos",
					copy: "Para transformar datos dispersos en mapas y bases de datos consultables, consistentes y publicables.",
					points: [
						"Diseño y administración de geodatabases",
						"Georreferenciación de cartografía histórica",
						"Mapas temáticos: litio, oro, tierras raras, grafito",
						"Análisis espacial y mapas de potencial minero"
					]
				},
				{
					num: "03",
					title: "Exploración, modelado y asesoría técnica",
					copy: "Para empresas e instituciones que buscan apoyo experto en recursos minerales y cooperación geológica.",
					points: [
						"Modelado de depósitos minerales con Micromine",
						"Compilación y normalización de datos de yacimientos",
						"Asistencia técnica a servicios geológicos",
						"Capacitación, manuales y documentación de sistemas"
					]
				}
			]
		},
		ctaBand: {
			title: "¿Tienes una oportunidad para Miriela?",
			copy: "Proyectos de cartografía, análisis GIS o exploración mineral: escríbeme y conversemos.",
			btn: "Contáctame"
		},
		areas: {
			kicker: "Qué puedo aportar",
			title: "Áreas de especialidad",
			intro: "Combino la práctica de campo clásica con las herramientas digitales modernas, con un propósito claro: que los datos geológicos se conviertan en decisiones.",
			chips: [
				{
					id: "all",
					label: "Todo"
				},
				{
					id: "mapping",
					label: "Cartografía geológica"
				},
				{
					id: "gis",
					label: "GIS & análisis espacial"
				},
				{
					id: "modeling",
					label: "Modelado de depósitos"
				},
				{
					id: "data",
					label: "Bases de datos"
				},
				{
					id: "research",
					label: "Exploración & metalogenia"
				}
			],
			items: [
				{
					cat: "mapping",
					icon: "🧭",
					title: "Cartografía geológica",
					copy: "Cartografía de campo y de escritorio a distintas escalas, desde reconocimiento regional hasta detalle para exploración.",
					points: [
						"Mapeo geológico de campo",
						"Mapa geológico nacional 1:100 000 (Cuba)",
						"Granitos y mineralizaciones asociadas",
						"Planos geológico-mineros"
					]
				},
				{
					cat: "gis",
					icon: "🗺️",
					title: "GIS y análisis espacial",
					copy: "Cartografía temática de calidad editorial y análisis territorial orientados a la toma de decisiones.",
					points: [
						"Mapas: litio, oro, REE, grafito, diamantes",
						"Georreferenciación de mapas históricos",
						"Mapas de potencial y favorabilidad",
						"Salidas web: PortalGeomin / IDE Chile"
					]
				},
				{
					cat: "modeling",
					icon: "⛏️",
					title: "Modelado de depósitos minerales",
					copy: "Interpretación geológica en 3D y modelado de cuerpos mineralizados para la estimación de recursos.",
					points: [
						"Modelado con Micromine",
						"Integración de sondajes y leyes",
						"Interpretación de cuerpos mineralizados",
						"Validación y documentación de modelos"
					]
				},
				{
					cat: "data",
					icon: "💾",
					title: "Bases de datos geológicas",
					copy: "Diseño, normalización y administración de bases de datos de yacimientos minerales para instituciones y empresas.",
					points: [
						"Estructura de bases de datos metalogénicas",
						"Fichas normalizadas de yacimientos",
						"Gestión en Excel y Access",
						"Experiencia: SIGEX y BD de Chile (Sernageomin)"
					]
				},
				{
					cat: "research",
					icon: "🔬",
					title: "Exploración y metalogenia",
					copy: "Investigación aplicada a la exploración: desde la metalogenia regional hasta la petrología del yacimiento.",
					points: [
						"Prospecto Au–Cu La Unión, Camagüey (Cuba)",
						"Inclusiones fluidas e isótopos estables",
						"Publicaciones en revistas indexadas",
						"Asistencia técnica internacional (Guyana)"
					]
				}
			]
		},
		ia: {
			kicker: "IA aplicada a la geología",
			title: "Inteligencia Artificial para la exploración mineral",
			lead: "Desarrollo de soluciones que combinan Inteligencia Artificial, Machine Learning, SIG y datos geológicos para apoyar la exploración mineral y la identificación de nuevas áreas de interés.",
			badge: "Machine Learning · Modelado predictivo",
			imageCaption: "Datos que señalan dónde explorar.",
			formulaLabel: "Mi fórmula de trabajo",
			formulaWords: [
				"Geology",
				"Data",
				"GIS",
				"AI",
				"Automation"
			],
			items: [
				{
					icon: "🧠",
					title: "IA para exploración mineral",
					copy: "Modelos predictivos de prospectividad (MPM) y análisis de datos para identificar patrones y generar targets de exploración.",
					points: [
						"Modelos predictivos de prospectividad (MPM)",
						"Integración de datos geológicos, geoquímicos, geofísicos y satelitales",
						"Identificación de patrones",
						"Generación de targets"
					]
				},
				{
					icon: "🗺️",
					title: "Mapas predictivos de prospectividad",
					copy: "Workflows geoespaciales para integrar múltiples variables y generar mapas de potencial mineral.",
					points: [
						"Workflows geoespaciales reproducibles",
						"Integración de múltiples variables",
						"Mapas de potencial mineral",
						"Priorización de áreas de interés"
					]
				},
				{
					icon: "🗄️",
					title: "Bases de datos de yacimientos",
					copy: "Recopilación, limpieza, estructuración, normalización y análisis espacial de información sobre depósitos minerales.",
					points: [
						"Recopilación y compilación de datos",
						"Limpieza y estructuración",
						"Normalización de estándares",
						"Análisis espacial de depósitos"
					]
				},
				{
					icon: "🤖",
					title: "Automatización de workflows",
					copy: "Automatización del procesamiento e integración de datos para mejorar la eficiencia y reproducibilidad de los análisis de exploración.",
					points: [
						"Procesamiento automatizado de datos",
						"Integración de datos",
						"Mayor eficiencia operativa",
						"Análisis reproducibles"
					]
				}
			]
		},
		maps: {
			kicker: "Portafolio GIS",
			title: "Trabajos seleccionados",
			intro: "Una muestra de proyectos de cartografía y análisis espacial publicados en mi perfil de SpatialNode. Cada mapa resume datos públicos en una historia clara.",
			open: "Ver en SpatialNode",
			items: [
				{
					img: "/images/map-lithium.jpg",
					title: "Producción mundial de litio 2020",
					tag: "QGIS · Datos USGS",
					cat: "gis"
				},
				{
					img: "/images/map-brazil.jpg",
					title: "Depósitos de oro en Brasil",
					tag: "QGIS · Datos CPRM 2022",
					cat: "mapping"
				},
				{
					img: "/images/map-manganese.jpg",
					title: "Producción mundial de manganeso 2021",
					tag: "QGIS · Datos USGS",
					cat: "gis"
				},
				{
					img: "/images/map-ree.jpg",
					title: "Distribución global de tierras raras",
					tag: "QGIS · Compilación",
					cat: "gis"
				},
				{
					img: "/images/map-stratigraphy.jpg",
					title: "Cartografía geológica de superficie",
					tag: "QGIS · Cartografía",
					cat: "mapping"
				},
				{
					img: "/images/map-deposits.jpg",
					title: "Yacimientos y prospectos minerales",
					tag: "SIG · Compilación",
					cat: "data"
				}
			]
		},
		journey: {
			kicker: "Trayectoria",
			title: "Un recorrido por tres continentes",
			intro: "De los levantamientos geológicos de Cuba a la gestión de datos del servicio geológico de Chile y la consultoría GIS en Brasil.",
			steps: [
				{
					period: "Brasil · Actualidad",
					flag: "🇧🇷",
					role: "Geóloga freelance · Consultoría GIS",
					org: "Proyectos independientes y colaboraciones",
					place: "Florianópolis, Brasil",
					points: [
						"Cartografía digital y mapas de potencial minero",
						"Depósitos de oro en Brasil (fuentes CPRM)",
						"Georreferenciación de mapas geológicos históricos",
						"Mapas temáticos globales: litio, tierras raras, grafito, manganeso"
					],
					highlights: [{
						icon: "🤖",
						title: "IA aplicada a la Exploración Mineral",
						copy: "Aplicación de Inteligencia Artificial en el análisis de datos geológicos, apoyo a la clasificación de depósitos minerales, validación de modelos de depósito y control de calidad de los resultados."
					}, {
						icon: "🗄️",
						title: "Bases de Datos de Depósitos Minerales",
						copy: "Recopilación, limpieza, estructuración, normalización y análisis espacial de datos sobre depósitos minerales, con revisión y control de calidad de la información."
					}]
				},
				{
					period: "Chile · 2010 – 2019",
					flag: "🇨🇱",
					role: "Encargada de la Unidad de Recursos Minerales",
					org: "Departamento de Geología Aplicada · Sernageomin",
					place: "Santiago, Chile",
					points: [
						"Liderazgo de la base de datos de yacimientos minerales de Chile",
						"Product owner del sistema SIGEX para el fomento de la exploración",
						"Soluciones GIS para el registro de depósitos minerales",
						"Apoyo en la gestión de desastres naturales",
						"Asistencia técnica en cartografía a Guyana (2017)"
					],
					highlights: []
				},
				{
					period: "Cuba · 2002 – 2010",
					flag: "🇨🇺",
					role: "Geóloga",
					org: "Instituto de Geología y Paleontología (IGP)",
					place: "La Habana, Cuba",
					points: [
						"Cartografía geológica del Mapa de Cuba 1:100 000",
						"Cartografía de granitos y mineralizaciones asociadas",
						"Caracterización mineralógica y petrológica",
						"Investigación del prospecto Au–Cu La Unión (Camagüey)"
					],
					highlights: []
				}
			],
			imageCaption: "El trabajo de campo: donde empieza todo mapa.",
			pubsKicker: "Publicaciones",
			pubsTitle: "Investigación y documentos técnicos",
			pubsIntro: "Artículos, presentaciones y documentos técnicos sobre bases de datos de yacimientos, GIS y metalogenia.",
			pubs: [
				{
					title: "The La Unión Au±Cu prospect, Camagüey District, Cuba: fluid inclusion and stable isotope evidence for ore-forming processes",
					venue: "Mineralium Deposita · Springer",
					url: "https://link.springer.com/article/10.1007/s00126-010-0313-8"
				},
				{
					title: "Estructura de la base de datos para las fichas mineras metalogénicas",
					venue: "Sernageomin · Biblioteca técnica",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/12993%5Fv4%5FS13%5F024.pdf"
				},
				{
					title: "Características principales de la base de datos de yacimientos minerales de Chile",
					venue: "Sernageomin · Congreso Geológico Chileno",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/14127%5Fpp%5F972%5F974.pdf"
				},
				{
					title: "Implementación de soluciones GIS para el registro de depósitos minerales en Chile",
					venue: "Sernageomin",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/14905%5Fv2%5Fpp%5F141%5F144.pdf"
				},
				{
					title: "SIGEX — Sistema de Información Geológica de Exploración: un avance para el fomento de la exploración minera en Chile",
					venue: "Comisión Minera de Chile",
					url: "https://www.comisionminera.cl/wp-content/uploads/2023/03/4-Sistema-Informacion-SIGEX-M.-Ulloa-Sernageomin.pdf"
				}
			]
		},
		contact: {
			kicker: "Contacto",
			title: "¿Tienes un proyecto entre manos?",
			lead: "Ya sea un mapa urgente, una base de datos por ordenar o una campaña de mapeo por delante — cuéntamelo. Respondo en español, inglés o portugués.",
			langs: "Español · English · Português",
			waSub: "Escríbeme por WhatsApp",
			waMessage: "Hola Miriela, vi tu sitio web y me gustaría conversar sobre un proyecto de geología o GIS.",
			linkedin: "Escríbeme en LinkedIn",
			mapsBtn: "Ver mapas en SpatialNode",
			siteBtn: "mirielaulloa.com",
			emailHint: "Tiempo de respuesta: 24–48 h",
			form: {
				title: "O escríbeme un correo",
				intro: "Si prefieres un correo formal, cuéntame tu proyecto de geología, GIS o datos y te responderé con una propuesta.",
				name: "Nombre",
				namePlaceholder: "Tu nombre",
				email: "Correo electrónico",
				emailPlaceholder: "tu@correo.com",
				message: "Mensaje",
				messagePlaceholder: "Describe tu proyecto: objetivos, plazos y zona de trabajo…",
				send: "Enviar mensaje",
				sending: "Enviando…",
				success: "¡Gracias! Mensaje enviado. Te responderé en 24–48 h.",
				error: "No pudimos enviar el mensaje. Inténtalo de nuevo o escríbeme por WhatsApp."
			},
			final: {
				kicker: "Resumen",
				title: "Geología, datos y mapas para decidir mejor.",
				copy: "Experiencia en servicio geológico nacional, investigación publicada y portafolio GIS internacional."
			}
		},
		footer: {
			tagline: "Geóloga · Máster en Ciencias · Especialista GIS",
			made: "Hecho con cariño, curvas de nivel y café.",
			rights: "Todos los derechos reservados.",
			backTop: "Volver arriba"
		}
	},
	en: {
		htmlLang: "en",
		articles: {
			title: "Articles",
			intro: "Notes on geology, exploration, mapping and artificial intelligence.",
			all: "All",
			empty: "There are no published articles yet.",
			error: "The articles could not be loaded. Please try again in a few minutes.",
			back: "Back to articles",
			categories: {
				geology: "Geology",
				exploration: "Mineral exploration",
				gis: "GIS and mapping",
				ai: "Artificial intelligence",
				news: "News"
			}
		},
		nav: {
			articles: "Articles",
			areas: "Expertise",
			ia: "AI & ML",
			maps: "Maps",
			journey: "Career",
			publications: "Publications",
			contact: "Contact",
			hire: "Hire me"
		},
		hero: {
			kicker: "Geologist · MSc · GIS Specialist",
			availability: "Available for geology & GIS projects",
			titlePre: "From the rock to the",
			titleAccent: "map",
			titlePost: ".",
			lead: "I'm Miriela Ulloa Santana, a geologist with over two decades of international experience in geological mapping, mineral resources and geographic information systems. I have worked in Cuba, Chile, Guyana and Brazil — from national geological mapping at 1:100,000 scale to mineral-deposit database management and spatial analysis for mining exploration.",
			ctaPrimary: "Explore my work",
			ctaSecondary: "Let's talk about your project",
			scroll: "Discover more",
			chip1: "Digital cartography",
			chip2: "Geological databases",
			chip3: "Deposit modeling",
			chip4: "Spatial analysis",
			imageCaption: "Fieldwork and geological mapping"
		},
		stats: [
			{
				value: "+20",
				label: "years of experience"
			},
			{
				value: "4",
				label: "countries · Cuba, Chile, Guyana, Brazil"
			},
			{
				value: "1:100,000",
				label: "national geological mapping scale"
			},
			{
				value: "5",
				label: "technical & scientific publications"
			}
		],
		tools: {
			kicker: "Toolbox",
			title: "The tools behind my work",
			intro: "This site brings together how I apply technology to real geological projects — from the field notebook to the final map and the institutional database.",
			items: [
				{
					name: "QGIS · ArcGIS",
					copy: "Thematic cartography, spatial analysis, georeferencing and publication-ready map design."
				},
				{
					name: "Micromine",
					copy: "Geological and mineralized-body modeling, drillhole integration and resource interpretation."
				},
				{
					name: "Geoscience ANALYST",
					copy: "3D visualization and integration of geological, geochemical and geophysical data."
				},
				{
					name: "Excel · Access",
					copy: "Compilation, standardization and administration of geological and mining databases."
				},
				{
					name: "Fieldwork",
					copy: "Outcrop mapping, stratigraphic columns, sampling and drill-core description."
				},
				{
					name: "Technical writing",
					copy: "Reports, scientific papers, system manuals and standardized deposit records."
				}
			],
			stripLabel: "Geology · Data · Maps",
			stripItems: [
				"Geological mapping",
				"GIS",
				"Mineral deposits",
				"QGIS",
				"Micromine",
				"Exploration",
				"Metallogeny",
				"Databases",
				"Spatial analysis",
				"Geoscience ANALYST",
				"Remote sensing",
				"Mineral resources"
			]
		},
		ways: {
			kicker: "Three ways to work",
			title: "How to work with me",
			intro: "Senior geologist available for employment, consulting or one-off projects. I bring national geological-survey rigor to every deliverable: verified data, clean maps and clear documentation.",
			miniTitle: "Ways to collaborate",
			imageCaption: "Drill cores: the physical record of the subsurface.",
			items: [
				{
					num: "01",
					title: "Geological mapping",
					copy: "For projects that need reliable field mapping and up-to-date geological-mining plans.",
					points: [
						"Field and detail geological mapping",
						"Updating geological-mining plans",
						"Cross-sections, columns and geological profiles",
						"Structural and lithological interpretation"
					]
				},
				{
					num: "02",
					title: "GIS, digital cartography & databases",
					copy: "To turn scattered data into consistent, queryable and publishable maps and databases.",
					points: [
						"Geodatabase design and administration",
						"Georeferencing of historical maps",
						"Thematic maps: lithium, gold, REE, graphite",
						"Spatial analysis & mineral potential mapping"
					]
				},
				{
					num: "03",
					title: "Exploration, modeling & technical advice",
					copy: "For companies and institutions seeking expert support in mineral resources and geological cooperation.",
					points: [
						"Mineral deposit modeling with Micromine",
						"Deposit data compilation & standardization",
						"Technical assistance to geological surveys",
						"Training, manuals and system documentation"
					]
				}
			]
		},
		ctaBand: {
			title: "Have an opportunity for Miriela?",
			copy: "Mapping, GIS analysis or mineral exploration projects — reach out and let's talk.",
			btn: "Contact me"
		},
		areas: {
			kicker: "What I can help with",
			title: "Areas of expertise",
			intro: "I combine classic field practice with modern digital tools, with one clear purpose: turning geological data into decisions.",
			chips: [
				{
					id: "all",
					label: "All"
				},
				{
					id: "mapping",
					label: "Geological mapping"
				},
				{
					id: "gis",
					label: "GIS & spatial analysis"
				},
				{
					id: "modeling",
					label: "Deposit modeling"
				},
				{
					id: "data",
					label: "Databases"
				},
				{
					id: "research",
					label: "Exploration & metallogeny"
				}
			],
			items: [
				{
					cat: "mapping",
					icon: "🧭",
					title: "Geological mapping",
					copy: "Field and desk mapping at different scales, from regional reconnaissance to exploration detail.",
					points: [
						"Field geological mapping",
						"1:100,000 national geological map (Cuba)",
						"Granites and associated mineralization",
						"Geological-mining plans"
					]
				},
				{
					cat: "gis",
					icon: "🗺️",
					title: "GIS & spatial analysis",
					copy: "Publication-quality thematic cartography and territorial analysis for decision-making.",
					points: [
						"Maps: lithium, gold, REE, graphite, diamonds",
						"Georeferencing of historical maps",
						"Mineral potential & favorability maps",
						"Web outputs: PortalGeomin / IDE Chile"
					]
				},
				{
					cat: "modeling",
					icon: "⛏️",
					title: "Mineral deposit modeling",
					copy: "3D geological interpretation and modeling of mineralized bodies for resource estimation.",
					points: [
						"Modeling with Micromine",
						"Drillhole and grade integration",
						"Mineralized body interpretation",
						"Model validation & documentation"
					]
				},
				{
					cat: "data",
					icon: "💾",
					title: "Geological databases",
					copy: "Design, standardization and administration of mineral deposit databases for institutions and companies.",
					points: [
						"Metallogenic database structures",
						"Standardized deposit records",
						"Excel & Access management",
						"Experience: SIGEX & Chile database (Sernageomin)"
					]
				},
				{
					cat: "research",
					icon: "🔬",
					title: "Exploration & metallogeny",
					copy: "Research applied to exploration — from regional metallogeny to deposit-scale petrology.",
					points: [
						"La Unión Au–Cu prospect, Camagüey (Cuba)",
						"Fluid inclusions & stable isotopes",
						"Peer-reviewed publications",
						"International technical assistance (Guyana)"
					]
				}
			]
		},
		ia: {
			kicker: "AI applied to geology",
			title: "Artificial intelligence for mineral exploration",
			lead: "Developing solutions that combine Artificial Intelligence, Machine Learning, GIS and geological data to support mineral exploration and the identification of new areas of interest.",
			badge: "Machine Learning · Predictive modeling",
			imageCaption: "Data that points to where to explore.",
			formulaLabel: "My working formula",
			formulaWords: [
				"Geology",
				"Data",
				"GIS",
				"AI",
				"Automation"
			],
			items: [
				{
					icon: "🧠",
					title: "AI for mineral exploration",
					copy: "Predictive prospectivity models (MPM) and data analysis to identify patterns and generate exploration targets.",
					points: [
						"Predictive prospectivity modeling (MPM)",
						"Geological, geochemical, geophysical & satellite data",
						"Pattern identification",
						"Target generation"
					]
				},
				{
					icon: "🗺️",
					title: "Predictive prospectivity maps",
					copy: "Geospatial workflows that integrate multiple variables to generate mineral potential maps.",
					points: [
						"Reproducible geospatial workflows",
						"Multi-variable integration",
						"Mineral potential maps",
						"Ranking of priority areas"
					]
				},
				{
					icon: "🗄️",
					title: "Mineral deposit databases",
					copy: "Collection, cleaning, structuring, normalization and spatial analysis of mineral deposit information.",
					points: [
						"Data collection & compilation",
						"Cleaning & structuring",
						"Data standardization",
						"Spatial analysis of deposits"
					]
				},
				{
					icon: "🤖",
					title: "Workflow automation",
					copy: "Automating data processing and integration to improve efficiency and reproducibility of exploration analyses.",
					points: [
						"Automated data processing",
						"Data integration",
						"Greater operational efficiency",
						"Reproducible analyses"
					]
				}
			]
		},
		maps: {
			kicker: "GIS portfolio",
			title: "Selected works",
			intro: "A sample of cartography and spatial analysis projects published on my SpatialNode profile. Each map turns public data into a clear story.",
			open: "View on SpatialNode",
			items: [
				{
					img: "/images/map-lithium.jpg",
					title: "World lithium production 2020",
					tag: "QGIS · USGS data",
					cat: "gis"
				},
				{
					img: "/images/map-brazil.jpg",
					title: "Gold deposits in Brazil",
					tag: "QGIS · CPRM 2022 data",
					cat: "mapping"
				},
				{
					img: "/images/map-manganese.jpg",
					title: "World manganese production 2021",
					tag: "QGIS · USGS data",
					cat: "gis"
				},
				{
					img: "/images/map-ree.jpg",
					title: "Global distribution of rare earths",
					tag: "QGIS · Compilation",
					cat: "gis"
				},
				{
					img: "/images/map-stratigraphy.jpg",
					title: "Surficial geological mapping",
					tag: "QGIS · Mapping",
					cat: "mapping"
				},
				{
					img: "/images/map-deposits.jpg",
					title: "Mineral deposits & prospects",
					tag: "GIS · Compilation",
					cat: "data"
				}
			]
		},
		journey: {
			kicker: "Career",
			title: "A journey across three continents",
			intro: "From geological surveys in Cuba to data management at Chile's geological survey and GIS consulting in Brazil.",
			steps: [
				{
					period: "Brazil · Present",
					flag: "🇧🇷",
					role: "Freelance geologist · GIS consulting",
					org: "Independent projects & collaborations",
					place: "Florianópolis, Brazil",
					points: [
						"Digital cartography & mineral potential maps",
						"Gold deposits in Brazil (CPRM sources)",
						"Georeferencing of historical geological maps",
						"Global thematic maps: lithium, REE, graphite, manganese"
					],
					highlights: [{
						icon: "🤖",
						title: "AI applied to Mineral Exploration",
						copy: "Application of Artificial Intelligence to the analysis of geological data, support for mineral deposit classification, validation of deposit models and quality control of results."
					}, {
						icon: "🗄️",
						title: "Mineral Deposit Databases",
						copy: "Collection, cleaning, structuring, standardization and spatial analysis of mineral deposit data, with review and quality control of the information."
					}]
				},
				{
					period: "Chile · 2010 – 2019",
					flag: "🇨🇱",
					role: "Head of the Mineral Resources Unit",
					org: "Applied Geology Department · Sernageomin",
					place: "Santiago, Chile",
					points: [
						"Leadership of Chile's mineral deposit database",
						"Product owner of SIGEX, an exploration promotion system",
						"GIS solutions for registering mineral deposits",
						"Natural disaster management support",
						"Geological mapping technical assistance in Guyana (2017)"
					],
					highlights: []
				},
				{
					period: "Cuba · 2002 – 2010",
					flag: "🇨🇺",
					role: "Geologist",
					org: "Institute of Geology and Palaeontology (IGP)",
					place: "Havana, Cuba",
					points: [
						"Geological mapping of the Map of Cuba 1:100,000",
						"Mapping of granites and associated mineralization",
						"Mineralogical and petrological characterization",
						"Research on the La Unión Au–Cu prospect (Camagüey)"
					],
					highlights: []
				}
			],
			imageCaption: "Fieldwork: where every map begins.",
			pubsKicker: "Publications",
			pubsTitle: "Research & technical documents",
			pubsIntro: "Papers, presentations and technical documents on mineral deposit databases, GIS and metallogeny.",
			pubs: [
				{
					title: "The La Unión Au±Cu prospect, Camagüey District, Cuba: fluid inclusion and stable isotope evidence for ore-forming processes",
					venue: "Mineralium Deposita · Springer",
					url: "https://link.springer.com/article/10.1007/s00126-010-0313-8"
				},
				{
					title: "Database structure for metallogenic mining forms",
					venue: "Sernageomin · Technical library",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/12993%5Fv4%5FS13%5F024.pdf"
				},
				{
					title: "Main features of the Chilean mineral deposits database",
					venue: "Sernageomin · Chilean Geological Congress",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/14127%5Fpp%5F972%5F974.pdf"
				},
				{
					title: "Implementing GIS solutions for registering mineral deposits in Chile",
					venue: "Sernageomin",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/14905%5Fv2%5Fpp%5F141%5F144.pdf"
				},
				{
					title: "SIGEX — Geological Exploration Information System: advancing mineral exploration promotion in Chile",
					venue: "Comisión Minera de Chile",
					url: "https://www.comisionminera.cl/wp-content/uploads/2023/03/4-Sistema-Informacion-SIGEX-M.-Ulloa-Sernageomin.pdf"
				}
			]
		},
		contact: {
			kicker: "Contact",
			title: "Do you have a project on your hands?",
			lead: "An urgent map, a database to organize or a mapping campaign ahead — tell me about it. I reply in Spanish, English or Portuguese.",
			langs: "Español · English · Português",
			waSub: "Chat with me on WhatsApp",
			waMessage: "Hi Miriela, I saw your website and I'd like to talk about a geology or GIS project.",
			linkedin: "Message me on LinkedIn",
			mapsBtn: "See maps on SpatialNode",
			siteBtn: "mirielaulloa.com",
			emailHint: "Response time: 24–48 h",
			form: {
				title: "Or send me an email",
				intro: "Prefer a formal email? Tell me about your geology, GIS or data project and I'll get back to you with a proposal.",
				name: "Name",
				namePlaceholder: "Your name",
				email: "Email address",
				emailPlaceholder: "you@email.com",
				message: "Message",
				messagePlaceholder: "Describe your project: goals, timeline and working area…",
				send: "Send message",
				sending: "Sending…",
				success: "Thanks! Your message was sent. I'll reply within 24–48 h.",
				error: "We couldn't send your message. Please try again or reach me on WhatsApp."
			},
			final: {
				kicker: "In short",
				title: "Geology, data and maps to decide better.",
				copy: "National geological survey experience, published research and an international GIS portfolio."
			}
		},
		footer: {
			tagline: "Geologist · Master of Science · GIS Specialist",
			made: "Made with care, contour lines and coffee.",
			rights: "All rights reserved.",
			backTop: "Back to top"
		}
	},
	pt: {
		htmlLang: "pt",
		articles: {
			title: "Artigos",
			intro: "Notas sobre geologia, exploração, cartografia e inteligência artificial.",
			all: "Todos",
			empty: "Ainda não há artigos publicados.",
			error: "Não foi possível carregar os artigos. Tente novamente em alguns minutos.",
			back: "Voltar aos artigos",
			categories: {
				geology: "Geologia",
				exploration: "Exploração mineral",
				gis: "SIG e cartografia",
				ai: "Inteligência artificial",
				news: "Notícias"
			}
		},
		nav: {
			articles: "Artigos",
			areas: "Especialidades",
			ia: "IA & ML",
			maps: "Mapas",
			journey: "Trajetória",
			publications: "Publicações",
			contact: "Contato",
			hire: "Contratar"
		},
		hero: {
			kicker: "Geóloga · MSc · Especialista em SIG",
			availability: "Disponível para projetos de geologia e SIG",
			titlePre: "Da rocha ao",
			titleAccent: "mapa",
			titlePost: ".",
			lead: "Sou Miriela Ulloa Santana, geóloga com mais de duas décadas de experiência internacional em mapeamento geológico, recursos minerais e sistemas de informação geográfica. Trabalhei em Cuba, Chile, Guiana e Brasil: do mapeamento geológico nacional na escala 1:100 000 à gestão de bancos de dados de depósitos minerais e à análise espacial para exploração mineral.",
			ctaPrimary: "Explore meu trabalho",
			ctaSecondary: "Vamos conversar sobre seu projeto",
			scroll: "Descubra mais",
			chip1: "Cartografia digital",
			chip2: "Bancos de dados geológicos",
			chip3: "Modelagem de depósitos",
			chip4: "Análise espacial",
			imageCaption: "Trabalho de campo e mapeamento geológico"
		},
		stats: [
			{
				value: "+20",
				label: "anos de experiência"
			},
			{
				value: "4",
				label: "países · Cuba, Chile, Guiana, Brasil"
			},
			{
				value: "1:100 000",
				label: "escala de mapeamento geológico nacional"
			},
			{
				value: "5",
				label: "publicações técnicas e científicas"
			}
		],
		tools: {
			kicker: "Caixa de ferramentas",
			title: "As ferramentas por trás do meu trabalho",
			intro: "Este site reúne a forma como aplico a tecnologia a projetos geológicos reais — do caderno de campo ao mapa final e ao banco de dados institucional.",
			items: [
				{
					name: "QGIS · ArcGIS",
					copy: "Cartografia temática, análise espacial, georreferenciamento e mapas com qualidade editorial."
				},
				{
					name: "Micromine",
					copy: "Modelagem geológica e de corpos mineralizados, integração de sondagens e interpretação de recursos."
				},
				{
					name: "Geoscience ANALYST",
					copy: "Visualização e integração 3D de dados geológicos, geoquímicos e geofísicos."
				},
				{
					name: "Excel · Access",
					copy: "Compilação, padronização e administração de bancos de dados geológicos e mineiros."
				},
				{
					name: "Trabalho de campo",
					copy: "Mapeamento de afloramentos, colunas estratigráficas, amostragem e descrição de testemunhos."
				},
				{
					name: "Documentação técnica",
					copy: "Relatórios, artigos científicos, manuais de sistemas e fichas padronizadas de depósitos."
				}
			],
			stripLabel: "Geologia · Dados · Mapas",
			stripItems: [
				"Mapeamento geológico",
				"SIG",
				"Depósitos minerais",
				"QGIS",
				"Micromine",
				"Exploração",
				"Metalogenia",
				"Bancos de dados",
				"Análise espacial",
				"Geoscience ANALYST",
				"Sensoriamento remoto",
				"Recursos minerais"
			]
		},
		ways: {
			kicker: "Três formas de trabalhar",
			title: "Como trabalhar comigo",
			intro: "Geóloga sênior disponível para emprego, consultoria ou projetos pontuais. Levo o rigor de serviço geológico nacional a cada entrega: dados verificados, mapas limpos e documentação clara.",
			miniTitle: "Formas de colaborar",
			imageCaption: "Testemunhos de sondagem: o registro físico do subsolo.",
			items: [
				{
					num: "01",
					title: "Mapeamento geológico",
					copy: "Para projetos que precisam de mapeamento de campo confiável e planos geológico-mineiros atualizados.",
					points: [
						"Mapeamento geológico de campo e de detalhe",
						"Atualização de planos geológico-mineiros",
						"Seções, colunas e perfis geológicos",
						"Interpretação estrutural e litológica"
					]
				},
				{
					num: "02",
					title: "SIG, cartografia digital e bancos de dados",
					copy: "Para transformar dados dispersos em mapas e bancos de dados consistentes, consultáveis e publicáveis.",
					points: [
						"Projeto e administração de geodatabases",
						"Georreferenciamento de mapas históricos",
						"Mapas temáticos: lítio, ouro, terras raras, grafita",
						"Análise espacial e mapas de potencial mineral"
					]
				},
				{
					num: "03",
					title: "Exploração, modelagem e assessoria técnica",
					copy: "Para empresas e instituições que buscam apoio especializado em recursos minerais e cooperação geológica.",
					points: [
						"Modelagem de depósitos minerais com Micromine",
						"Compilação e padronização de dados de depósitos",
						"Assistência técnica a serviços geológicos",
						"Capacitação, manuais e documentação de sistemas"
					]
				}
			]
		},
		ctaBand: {
			title: "Tem uma oportunidade para a Miriela?",
			copy: "Projetos de mapeamento, análise SIG ou exploração mineral: escreva e vamos conversar.",
			btn: "Fale comigo"
		},
		areas: {
			kicker: "Como posso ajudar",
			title: "Áreas de especialidade",
			intro: "Combino a prática clássica de campo com as ferramentas digitais modernas, com um propósito claro: transformar dados geológicos em decisões.",
			chips: [
				{
					id: "all",
					label: "Tudo"
				},
				{
					id: "mapping",
					label: "Mapeamento geológico"
				},
				{
					id: "gis",
					label: "SIG & análise espacial"
				},
				{
					id: "modeling",
					label: "Modelagem de depósitos"
				},
				{
					id: "data",
					label: "Bancos de dados"
				},
				{
					id: "research",
					label: "Exploração & metalogenia"
				}
			],
			items: [
				{
					cat: "mapping",
					icon: "🧭",
					title: "Mapeamento geológico",
					copy: "Mapeamento de campo e de escritório em diferentes escalas, do reconhecimento regional ao detalhe de exploração.",
					points: [
						"Mapeamento geológico de campo",
						"Mapa geológico nacional 1:100 000 (Cuba)",
						"Granitos e mineralizações associadas",
						"Planos geológico-mineiros"
					]
				},
				{
					cat: "gis",
					icon: "🗺️",
					title: "SIG e análise espacial",
					copy: "Cartografia temática com qualidade editorial e análise territorial orientada à tomada de decisão.",
					points: [
						"Mapas: lítio, ouro, terras raras, grafita, diamantes",
						"Georreferenciamento de mapas históricos",
						"Mapas de potencial e favorabilidade",
						"Saídas web: PortalGeomin / IDE Chile"
					]
				},
				{
					cat: "modeling",
					icon: "⛏️",
					title: "Modelagem de depósitos minerais",
					copy: "Interpretação geológica em 3D e modelagem de corpos mineralizados para estimativa de recursos.",
					points: [
						"Modelagem com Micromine",
						"Integração de sondagens e teores",
						"Interpretação de corpos mineralizados",
						"Validação e documentação de modelos"
					]
				},
				{
					cat: "data",
					icon: "💾",
					title: "Bancos de dados geológicos",
					copy: "Projeto, padronização e administração de bancos de dados de depósitos minerais para instituições e empresas.",
					points: [
						"Estrutura de bancos de dados metalogenéticos",
						"Fichas padronizadas de depósitos",
						"Gestão em Excel e Access",
						"Experiência: SIGEX e BD do Chile (Sernageomin)"
					]
				},
				{
					cat: "research",
					icon: "🔬",
					title: "Exploração e metalogenia",
					copy: "Pesquisa aplicada à exploração: da metalogenia regional à petrologia do depósito.",
					points: [
						"Prospecto Au–Cu La Unión, Camagüey (Cuba)",
						"Inclusões fluidas e isótopos estáveis",
						"Publicações em periódicos indexados",
						"Assistência técnica internacional (Guiana)"
					]
				}
			]
		},
		ia: {
			kicker: "IA aplicada à geologia",
			title: "Inteligência Artificial para a exploração mineral",
			lead: "Desenvolvimento de soluções que combinam Inteligência Artificial, Machine Learning, SIG e dados geológicos para apoiar a exploração mineral e a identificação de novas áreas de interesse.",
			badge: "Machine Learning · Modelagem preditiva",
			imageCaption: "Dados que apontam onde explorar.",
			formulaLabel: "Minha fórmula de trabalho",
			formulaWords: [
				"Geology",
				"Data",
				"GIS",
				"AI",
				"Automation"
			],
			items: [
				{
					icon: "🧠",
					title: "IA para exploração mineral",
					copy: "Modelos preditivos de prospectividade (MPM) e análise de dados para identificar padrões e gerar alvos de exploração.",
					points: [
						"Modelos preditivos de prospectividade (MPM)",
						"Integração de dados geológicos, geoquímicos, geofísicos e de satélite",
						"Identificação de padrões",
						"Geração de alvos"
					]
				},
				{
					icon: "🗺️",
					title: "Mapas preditivos de prospectividade",
					copy: "Workflows geoespaciais para integrar múltiplas variáveis e gerar mapas de potencial mineral.",
					points: [
						"Workflows geoespaciais reproduzíveis",
						"Integração de múltiplas variáveis",
						"Mapas de potencial mineral",
						"Priorização de áreas de interesse"
					]
				},
				{
					icon: "🗄️",
					title: "Bancos de dados de depósitos minerais",
					copy: "Coleta, limpeza, estruturação, padronização e análise espacial de informações sobre depósitos minerais.",
					points: [
						"Coleta e compilação de dados",
						"Limpeza e estruturação",
						"Padronização de padrões",
						"Análise espacial de depósitos"
					]
				},
				{
					icon: "🤖",
					title: "Automação de workflows",
					copy: "Automação do processamento e da integração de dados para melhorar a eficiência e a reprodutibilidade das análises de exploração.",
					points: [
						"Processamento automatizado de dados",
						"Integração de dados",
						"Maior eficiência operacional",
						"Análises reproduzíveis"
					]
				}
			]
		},
		maps: {
			kicker: "Portfólio SIG",
			title: "Trabalhos selecionados",
			intro: "Uma amostra de projetos de cartografia e análise espacial publicados no meu perfil do SpatialNode. Cada mapa resume dados públicos em uma história clara.",
			open: "Ver no SpatialNode",
			items: [
				{
					img: "/images/map-lithium.jpg",
					title: "Produção mundial de lítio 2020",
					tag: "QGIS · Dados USGS",
					cat: "gis"
				},
				{
					img: "/images/map-brazil.jpg",
					title: "Depósitos de ouro no Brasil",
					tag: "QGIS · Dados CPRM 2022",
					cat: "mapping"
				},
				{
					img: "/images/map-manganese.jpg",
					title: "Produção mundial de manganês 2021",
					tag: "QGIS · Dados USGS",
					cat: "gis"
				},
				{
					img: "/images/map-ree.jpg",
					title: "Distribuição global de terras raras",
					tag: "QGIS · Compilação",
					cat: "gis"
				},
				{
					img: "/images/map-stratigraphy.jpg",
					title: "Mapeamento geológico de superfície",
					tag: "QGIS · Cartografia",
					cat: "mapping"
				},
				{
					img: "/images/map-deposits.jpg",
					title: "Depósitos e prospectos minerais",
					tag: "SIG · Compilação",
					cat: "data"
				}
			]
		},
		journey: {
			kicker: "Trajetória",
			title: "Uma carreira sem fronteiras",
			intro: "Dos levantamentos geológicos de Cuba à gestão de dados do serviço geológico do Chile e à consultoria SIG no Brasil.",
			steps: [
				{
					period: "Brasil · Atual",
					flag: "🇧🇷",
					role: "Geóloga freelance · Consultoria SIG",
					org: "Projetos independentes e colaborações",
					place: "Florianópolis, Brasil",
					points: [
						"Cartografia digital e mapas de potencial mineral",
						"Depósitos de ouro no Brasil (fontes CPRM)",
						"Georreferenciamento de mapas geológicos históricos",
						"Mapas temáticos globais: lítio, terras raras, grafita, manganês"
					],
					highlights: [{
						icon: "🤖",
						title: "IA aplicada à Exploração Mineral",
						copy: "Aplicação de Inteligência Artificial na análise de dados geológicos, apoio à classificação de depósitos minerais, validação de modelos de depósito e controle de qualidade dos resultados."
					}, {
						icon: "🗄️",
						title: "Bancos de Dados de Depósitos Minerais",
						copy: "Coleta, limpeza, estruturação, padronização e análise espacial de dados sobre depósitos minerais, com revisão e controle de qualidade das informações."
					}]
				},
				{
					period: "Chile · 2010 – 2019",
					flag: "🇨🇱",
					role: "Chefe da Unidade de Recursos Minerais",
					org: "Departamento de Geologia Aplicada · Sernageomin",
					place: "Santiago, Chile",
					points: [
						"Liderança do banco de dados de depósitos minerais do Chile",
						"Product owner do sistema SIGEX para fomento da exploração",
						"Soluções SIG para registro de depósitos minerais",
						"Apoio na gestão de desastres naturais",
						"Assistência técnica em mapeamento à Guiana (2017)"
					],
					highlights: []
				},
				{
					period: "Cuba · 2002 – 2010",
					flag: "🇨🇺",
					role: "Geóloga",
					org: "Instituto de Geologia e Paleontologia (IGP)",
					place: "Havana, Cuba",
					points: [
						"Mapeamento geológico do Mapa de Cuba 1:100 000",
						"Mapeamento de granitos e mineralizações associadas",
						"Caracterização mineralógica e petrológica",
						"Pesquisa do prospecto Au–Cu La Unión (Camagüey)"
					],
					highlights: []
				}
			],
			imageCaption: "Trabalho de campo: onde todo mapa começa.",
			pubsKicker: "Publicações",
			pubsTitle: "Pesquisa e documentos técnicos",
			pubsIntro: "Artigos, apresentações e documentos técnicos sobre bancos de dados de depósitos, SIG e metalogenia.",
			pubs: [
				{
					title: "The La Unión Au±Cu prospect, Camagüey District, Cuba: fluid inclusion and stable isotope evidence for ore-forming processes",
					venue: "Mineralium Deposita · Springer",
					url: "https://link.springer.com/article/10.1007/s00126-010-0313-8"
				},
				{
					title: "Estrutura do banco de dados para fichas mineiras metalogenéticas",
					venue: "Sernageomin · Biblioteca técnica",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/12993%5Fv4%5FS13%5F024.pdf"
				},
				{
					title: "Principais características do banco de dados de depósitos minerais do Chile",
					venue: "Sernageomin · Congresso Geológico Chileno",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/14127%5Fpp%5F972%5F974.pdf"
				},
				{
					title: "Implementação de soluções SIG para o registro de depósitos minerais no Chile",
					venue: "Sernageomin",
					url: "https://biblioteca.sernageomin.cl/opac/datafiles/14905%5Fv2%5Fpp%5F141%5F144.pdf"
				},
				{
					title: "SIGEX — Sistema de Informação Geológica de Exploração: um avanço para o fomento da exploração mineral no Chile",
					venue: "Comisión Minera de Chile",
					url: "https://www.comisionminera.cl/wp-content/uploads/2023/03/4-Sistema-Informacion-SIGEX-M.-Ulloa-Sernageomin.pdf"
				}
			]
		},
		contact: {
			kicker: "Contato",
			title: "Tem um projeto em mãos?",
			lead: "Um mapa urgente, um banco de dados para organizar ou uma campanha de mapeamento pela frente — me conte. Respondo em espanhol, inglês ou português.",
			langs: "Español · English · Português",
			waSub: "Fale comigo no WhatsApp",
			waMessage: "Olá Miriela, vi seu site e gostaria de conversar sobre um projeto de geologia ou SIG.",
			linkedin: "Escreva no LinkedIn",
			mapsBtn: "Ver mapas no SpatialNode",
			siteBtn: "mirielaulloa.com",
			emailHint: "Tempo de resposta: 24–48 h",
			form: {
				title: "Ou envie-me um e-mail",
				intro: "Se preferir um e-mail formal, conte sobre seu projeto de geologia, SIG ou dados e responderei com uma proposta.",
				name: "Nome",
				namePlaceholder: "Seu nome",
				email: "E-mail",
				emailPlaceholder: "voce@email.com",
				message: "Mensagem",
				messagePlaceholder: "Descreva seu projeto: objetivos, prazos e área de trabalho…",
				send: "Enviar mensagem",
				sending: "Enviando…",
				success: "Obrigada! Mensagem enviada. Responderei em 24–48 h.",
				error: "Não foi possível enviar a mensagem. Tente novamente ou fale comigo no WhatsApp."
			},
			final: {
				kicker: "Resumo",
				title: "Geologia, dados e mapas para decidir melhor.",
				copy: "Experiência em serviço geológico nacional, pesquisa publicada e portfólio SIG internacional."
			}
		},
		footer: {
			tagline: "Geóloga · Mestre em Ciências · Especialista em SIG",
			made: "Feito com carinho, curvas de nível e café.",
			rights: "Todos os direitos reservados.",
			backTop: "Voltar ao topo"
		}
	}
};
var LINKS = {
	linkedin: "https://www.linkedin.com/in/miriela-ulloa-santana/",
	whatsapp: "https://wa.me/5548984877636",
	whatsappDisplay: "+55 48 984877636",
	spatialnode: "https://spatialnode.net/mirielaus",
	website: "https://www.mirielaulloa.com",
	guyanaNews: "https://www.sernageomin.cl/sernageomin-visita-guyana-para-desarrollar-proyecto-de-cartografia-geoquimica-y-metalogenesis/"
};
//#endregion
//#region app/composables/useI18n.ts
var KEY = "mus-lang";
var DOC_TITLES = {
	es: "Miriela Ulloa Santana · Geóloga & Especialista GIS",
	en: "Miriela Ulloa Santana · Geologist & GIS Specialist",
	pt: "Miriela Ulloa Santana · Geóloga & Especialista em SIG"
};
function isLang(value) {
	return value === "es" || value === "en" || value === "pt";
}
/**
* SSR-safe language store for the trilingual (ES/EN/PT) one-page site.
*
* - Reads the visitor's saved language from the `mus-lang` cookie so the
*   server can render the correct language on first paint.
* - Falls back to localStorage / navigator language after hydration.
* - `setLang` persists the choice to both the cookie (SSR) and localStorage.
*/
function useI18n() {
	const cookie = useCookie(KEY, {
		default: () => null,
		sameSite: "lax",
		maxAge: 31536e3,
		path: "/"
	});
	const lang = useState(KEY, () => isLang(cookie.value) ? cookie.value : "es");
	const t = computed(() => translations[lang.value]);
	const htmlLang = computed(() => t.value.htmlLang);
	const docTitle = computed(() => DOC_TITLES[lang.value]);
	function setLang(next) {
		lang.value = next;
	}
	/** Applies a stored preference that the cookie didn't know about (after hydration). */
	async function applyStoredPreference() {}
	return {
		lang,
		t,
		htmlLang,
		docTitle,
		setLang,
		applyStoredPreference
	};
}
//#endregion
//#region app/composables/useSiteHead.ts
var FONTS_HREF = "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400;1,9..144,500;1,9..144,600&family=Manrope:wght@400;500;600;700;800&display=swap";
var FAVICON_HREF = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%AA%A8%3C/text%3E%3C/svg%3E";
var DESCRIPTION = "Miriela Ulloa Santana — Geologist, Master of Science and GIS specialist. Geological mapping, mineral resources databases and spatial analysis. Cuba · Chile · Brazil.";
/**
* Global document head: fonts, favicon and description are static; the
* `html lang` attribute and the <title> react to the active language.
*
* Note: in this Nuxt/unhead setup the `<html lang>` attribute is NOT reliably
* driven by `htmlAttrs` (SSR keeps its default, and post-hydration patches
* are stale). `useI18n` therefore keeps the attribute in sync explicitly and
* enforces it with a MutationObserver; a Nitro plugin also patches the SSR
* document from the `mus-lang` cookie.
*/
function useSiteHead() {
	const { htmlLang, docTitle } = useI18n();
	useHead$1(() => ({
		htmlAttrs: { lang: htmlLang.value },
		title: docTitle.value,
		meta: [{
			name: "description",
			content: DESCRIPTION
		}, {
			name: "theme-color",
			content: "#0c1712"
		}],
		link: [
			{
				rel: "icon",
				href: FAVICON_HREF
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossorigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: FONTS_HREF
			}
		]
	}));
}
//#endregion
//#region app/app.vue?vue&type=script&setup=true&lang.ts
var app_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "app",
	__ssrInlineRender: true,
	setup(__props) {
		useSiteHead();
		return (_ctx, _push, _parent, _attrs) => {
			const _component_NuxtRouteAnnouncer = ServerPlaceholder;
			const _component_NuxtPage = page_default;
			_push(`<div${ssrRenderAttrs(_attrs)}>`);
			_push(ssrRenderComponent(_component_NuxtRouteAnnouncer, null, null, _parent));
			_push(ssrRenderComponent(_component_NuxtPage, null, null, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/app.vue
var _sfc_setup$2 = app_vue_vue_type_script_setup_true_lang_default.setup;
app_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("app.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var app_default = app_vue_vue_type_script_setup_true_lang_default;
//#endregion
//#region node_modules/nuxt/dist/app/components/nuxt-error-page.vue
var _sfc_main$1 = {
	__name: "nuxt-error-page",
	__ssrInlineRender: true,
	props: { error: Object },
	setup(__props) {
		const _error = __props.error;
		const status = Number(_error.statusCode || 500);
		const is404 = status === 404;
		const statusText = _error.statusMessage ?? (is404 ? "Page Not Found" : "Internal Server Error");
		const description = _error.message || _error.toString();
		const stack = void 0;
		const _Error404 = defineAsyncComponent(() => import('../build/error-404-BLgcE1Dx.mjs'));
		const _Error = defineAsyncComponent(() => import('../build/error-500-BujyyVSw.mjs'));
		const ErrorTemplate = is404 ? _Error404 : _Error;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(unref(ErrorTemplate), mergeProps({
				status: unref(status),
				statusText: unref(statusText),
				statusCode: unref(status),
				statusMessage: unref(statusText),
				description: unref(description),
				stack: unref(stack)
			}, _attrs), null, _parent));
		};
	}
};
var _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/nuxt/dist/app/components/nuxt-error-page.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
//#endregion
//#region virtual:nuxt:node_modules%2F.cache%2Fnuxt%2F.nuxt%2Fisland-renderer.mjs
var IslandRenderer = () => null;
//#endregion
//#region node_modules/nuxt/dist/app/components/nuxt-root.vue
var _sfc_main = {
	__name: "nuxt-root",
	__ssrInlineRender: true,
	setup(__props) {
		const nuxtApp = useNuxtApp();
		nuxtApp.deferHydration();
		nuxtApp.ssrContext.url;
		const SingleRenderer = false;
		provide(PageRouteSymbol, useRoute$1());
		nuxtApp.hooks.callHookWith((hooks) => hooks.map((hook) => hook()), "vue:setup", []);
		const error = /* @__PURE__ */ useError();
		const abortRender = error.value && !nuxtApp.ssrContext.error;
		function invokeAppErrorHandler(err, target, info) {
			const errorHandler = nuxtApp.vueApp.config.errorHandler;
			if (errorHandler && !errorHandler.__nuxt_default) try {
				errorHandler(err, target, info);
			} catch (handlerError) {
				console.error("[nuxt] Error in `app.config.errorHandler`", handlerError);
			}
		}
		onErrorCaptured((err, target, info) => {
			nuxtApp.hooks.callHook("vue:error", err, target, info)?.catch((hookError) => console.error("[nuxt] Error in `vue:error` hook", hookError));
			{
				const p = nuxtApp.runWithContext(() => showError(err));
				onServerPrefetch(() => p);
				invokeAppErrorHandler(err, target, info);
				return false;
			}
		});
		const islandContext = nuxtApp.ssrContext.islandContext;
		return (_ctx, _push, _parent, _attrs) => {
			ssrRenderSuspense(_push, {
				default: () => {
					if (unref(abortRender)) _push(`<div></div>`);
					else if (unref(error)) _push(ssrRenderComponent(unref(_sfc_main$1), { error: unref(error) }, null, _parent));
					else if (unref(islandContext)) _push(ssrRenderComponent(unref(IslandRenderer), { context: unref(islandContext) }, null, _parent));
					else if (unref(SingleRenderer)) ssrRenderVNode(_push, createVNode(resolveDynamicComponent(unref(SingleRenderer)), null, null), _parent);
					else _push(ssrRenderComponent(unref(app_default), null, null, _parent));
				},
				_: 1
			});
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/nuxt/dist/app/components/nuxt-root.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
//#endregion
//#region node_modules/nuxt/dist/app/entry.js
var entry$1 = async function createNuxtAppServer(ssrContext) {
	const vueApp = createApp(_sfc_main);
	const nuxt = createNuxtApp({
		vueApp,
		ssrContext
	});
	try {
		await applyPlugins(nuxt, virtual_nuxt_node_modules_2F_cache_2Fnuxt_2F_nuxt_2Fplugins_server_default);
		await nuxt.hooks.callHook("app:created", vueApp);
	} catch (error) {
		await nuxt.hooks.callHook("app:error", error);
		nuxt.payload.error ||= createError$1(error);
	}
	if (ssrContext && (ssrContext["~renderResponse"] || ssrContext._renderResponse)) throw new Error("skipping render");
	return vueApp;
};
var entry_default = ((ssrContext) => entry$1(ssrContext));

const entry = /*#__PURE__*/Object.freeze(/*#__PURE__*/Object.defineProperty({
  __proto__: null,
  default: entry_default
}, Symbol.toStringTag, { value: 'Module' }));

export { $fetch$2 as $, ClientOnly as C, LINKS as L, NuxtLink as N, useRequestFetch as a, useHead$1 as b, useRoute$1 as c, defineNuxtRouteMiddleware as d, executeAsync as e, useAsyncData as f, useRouter as g, useRuntimeConfig as h, useI18n as i, createError$1 as j, useSeoMeta$1 as k, tryUseNuxtApp as l, useNuxtApp as m, navigateTo as n, useAppConfig as o, entry as p, translations as t, useState as u };
//# sourceMappingURL=entry.mjs.map
