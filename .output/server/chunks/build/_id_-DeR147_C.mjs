import { c as useRoute$1, g as useRouter, b as useHead$1, a as useRequestFetch, f as useAsyncData, u as useState, $ as $fetch$2, t as translations, C as ClientOnly } from '../virtual/entry.mjs';
import { A as AdminBreadcrumb_default, a as adminLabel, b as adminField, c as adminButtonSecondary, d as adminButton } from './adminStyles-xWuzUhiE.mjs';
import { defineComponent, ref, withAsyncContext, reactive, mergeProps, unref, computed, toValue, watch, isRef, useSSRContext } from 'vue';
import { onBeforeRouteLeave, onBeforeRouteUpdate } from 'vue-router';
import { ssrRenderAttrs, ssrRenderComponent, ssrInterpolate, ssrRenderList, ssrRenderAttr, ssrRenderClass, ssrRenderStyle, ssrIncludeBooleanAttr, ssrLooseContain, ssrLooseEqual } from 'vue/server-renderer';
import { N as CATEGORIES, l as hasContent } from '../nitro/nitro.mjs';
import 'nostics';
import 'nostics/formatters/ansi';
import '@vue/shared';
import 'pinia';
import 'fnv1a-64';
import 'object-identity';
import 'unhead/plugins';
import 'unhead/utils';
import '@iconify/vue';
import '../_/server.mjs';
import 'unhead/server';
import './useAdminAuth-BFUgyV-g.mjs';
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

//#region app/components/admin/RichText.vue?vue&type=script&setup=true&lang.ts
var RichText_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "RichText",
	__ssrInlineRender: true,
	props: {
		modelValue: {},
		label: {},
		readOnly: { type: Boolean }
	},
	emits: ["update:modelValue", "user-edit"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		watch(() => props.readOnly, (readOnly) => void 0);
		watch(() => props.modelValue, (value) => {
		});
		return (_ctx, _push, _parent, _attrs) => {
			const _component_ClientOnly = ClientOnly;
			_push(`<div${ssrRenderAttrs(mergeProps({
				role: "group",
				"aria-label": __props.label
			}, _attrs))}><span class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">${ssrInterpolate(__props.label)}</span>`);
			_push(ssrRenderComponent(_component_ClientOnly, null, {}, _parent));
			_push(`</div>`);
		};
	}
});
//#endregion
//#region app/components/admin/RichText.vue
var _sfc_setup$4 = RichText_vue_vue_type_script_setup_true_lang_default.setup;
RichText_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/RichText.vue");
	return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
var RichText_default = Object.assign(RichText_vue_vue_type_script_setup_true_lang_default, { __name: "AdminRichText" });
//#endregion
//#region app/components/admin/SaveButton.vue?vue&type=script&setup=true&lang.ts
var SaveButton_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "SaveButton",
	__ssrInlineRender: true,
	props: { state: {} },
	setup(__props) {
		const LABELS = {
			unchanged: "Guardar",
			modified: "Guardar",
			saving: "Guardando…",
			saved: "Guardado"
		};
		return (_ctx, _push, _parent, _attrs) => {
			_push(`<button${ssrRenderAttrs(mergeProps({
				type: "submit",
				class: "adminButton" in _ctx ? _ctx.adminButton : unref(adminButton),
				disabled: __props.state !== "modified"
			}, _attrs))}>${ssrInterpolate(LABELS[__props.state])}</button>`);
		};
	}
});
//#endregion
//#region app/components/admin/SaveButton.vue
var _sfc_setup$3 = SaveButton_vue_vue_type_script_setup_true_lang_default.setup;
SaveButton_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/SaveButton.vue");
	return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
var SaveButton_default = Object.assign(SaveButton_vue_vue_type_script_setup_true_lang_default, { __name: "AdminSaveButton" });
//#endregion
//#region app/utils/errorMessage.ts
/** The Spanish sentence to show in the admin for a failed request. */
function errorMessage(error, fallback) {
	const { statusCode, data } = error ?? {};
	if (statusCode === 401) return "Tu sesión expiró. Inicia sesión en otra pestaña y guarda de nuevo.";
	if (statusCode === 413) return data?.data?.message ?? "La imagen supera los 5 MB";
	return data?.data?.message ?? fallback;
}
//#endregion
//#region app/components/admin/ArticleForm.vue?vue&type=script&setup=true&lang.ts
var ArticleForm_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "ArticleForm",
	__ssrInlineRender: true,
	props: {
		modelValue: {},
		isNew: { type: Boolean },
		saveState: {},
		error: {}
	},
	emits: ["update:modelValue", "save"],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const CATEGORY_LABELS = translations.es.articles.categories;
		function set(key, value) {
			emit("update:modelValue", {
				...props.modelValue,
				[key]: value
			});
		}
		const uploading = ref(false);
		const uploadError = ref("");
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminRichText = RichText_default;
			const _component_AdminSaveButton = SaveButton_default;
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}>`);
			if (__props.error) _push(`<p role="alert" class="rounded-lg bg-clay-100 p-3 text-clay-700">${ssrInterpolate(__props.error)}</p>`);
			else _push(`<!---->`);
			_push(`<div><label for="article-title" class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Título</label><input id="article-title"${ssrRenderAttr("value", __props.modelValue.title)} required class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}"></div><div><label for="article-slug" class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Slug</label><input id="article-slug"${ssrRenderAttr("value", __props.modelValue.slug)} required class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}"></div><div><label for="article-description" class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Descripción</label><textarea id="article-description" rows="2" class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}">${ssrInterpolate(__props.modelValue.description ?? "")}</textarea></div><div><label for="article-image" class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Imagen</label><input id="article-image" type="file" accept="image/jpeg,image/png,image/webp,image/gif"${ssrIncludeBooleanAttr(unref(uploading)) ? " disabled" : ""} class="mt-1 block text-sm">`);
			if (unref(uploading)) _push(`<p role="status" class="text-sm text-ink-600">Subiendo…</p>`);
			else _push(`<!---->`);
			if (unref(uploadError)) _push(`<p role="alert" class="text-sm text-clay-700">${ssrInterpolate(unref(uploadError))}</p>`);
			else _push(`<!---->`);
			if (__props.modelValue.image) _push(`<div class="mt-2 flex items-center gap-4"><img${ssrRenderAttr("src", __props.modelValue.image)} alt="Imagen del artículo" class="size-24 rounded-lg object-cover"><button type="button" class="text-sm underline">Quitar imagen</button></div>`);
			else _push(`<!---->`);
			_push(`</div><div class="grid gap-5 sm:grid-cols-3"><div><label for="article-author" class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Autor</label><input id="article-author"${ssrRenderAttr("value", __props.modelValue.author ?? "")} class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}"></div><div><label for="article-category" class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Categoría</label><select id="article-category"${ssrRenderAttr("value", __props.modelValue.category)} class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}"><!--[-->`);
			ssrRenderList(unref(CATEGORIES), (key) => {
				_push(`<option${ssrRenderAttr("value", key)}>${ssrInterpolate(unref(CATEGORY_LABELS)[key])}</option>`);
			});
			_push(`<!--]--></select></div><div><label for="article-status" class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Estado</label><select id="article-status"${ssrRenderAttr("value", __props.modelValue.status)} class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}"><option value="draft">Borrador</option><option value="published">Publicado</option></select></div></div>`);
			_push(ssrRenderComponent(_component_AdminRichText, {
				"model-value": __props.modelValue.bodyHtml,
				label: "Texto",
				"onUpdate:modelValue": ($event) => set("bodyHtml", $event)
			}, null, _parent));
			_push(ssrRenderComponent(_component_AdminSaveButton, { state: __props.saveState }, null, _parent));
			_push(`</form>`);
		};
	}
});
//#endregion
//#region app/components/admin/ArticleForm.vue
var _sfc_setup$2 = ArticleForm_vue_vue_type_script_setup_true_lang_default.setup;
ArticleForm_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/ArticleForm.vue");
	return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
var ArticleForm_default = Object.assign(ArticleForm_vue_vue_type_script_setup_true_lang_default, { __name: "AdminArticleForm" });
//#endregion
//#region app/composables/useBackgroundTasks.ts
var TASKS_URL = "/api/admin/tasks";
/**
* Admin background tasks: the shared task list plus SSE-driven refreshes. The task table is the
* source of truth - SSE events are only a nudge to refetch, so a missed event is repaired by the
* refetch on (re)connect.
*/
function useBackgroundTasks() {
	const tasks = useState("background-tasks", () => []);
	const connected = useState("background-tasks-connected", () => false);
	async function refresh(fetcher = $fetch$2) {
		const result = await fetcher(TASKS_URL);
		tasks.value = result.tasks;
	}
	function taskFor(refId, refKey) {
		return computed(() => tasks.value.find((t) => t.refId === toValue(refId) && t.refKey === toValue(refKey) && t.status !== "processed") ?? null);
	}
	async function enqueueTranslation(articleId, locale, opts = {}) {
		const result = await $fetch$2(`/api/admin/articles/${articleId}/translations/${locale}/suggest`, {
			method: "POST",
			...opts.replace ? { query: { replace: "true" } } : {}
		});
		await refresh();
		return result;
	}
	async function retry(id) {
		await $fetch$2(`${TASKS_URL}/${id}/retry`, { method: "POST" });
		await refresh();
	}
	return {
		tasks,
		connected,
		refresh,
		taskFor,
		enqueueTranslation,
		retry
	};
}
//#endregion
//#region app/components/admin/TranslationEditor.vue?vue&type=script&setup=true&lang.ts
var TranslationEditor_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "TranslationEditor",
	__ssrInlineRender: true,
	props: {
		articleId: {},
		locale: {},
		translation: {},
		sourceUpdatedAt: {}
	},
	emits: [
		"saved",
		"deleted",
		"dirty"
	],
	setup(__props, { emit: __emit }) {
		const props = __props;
		const emit = __emit;
		const title = ref(props.translation?.title ?? "");
		const description = ref(props.translation?.description ?? "");
		const bodyHtml = ref(props.translation?.bodyHtml ?? "");
		const status = ref(props.translation?.status ?? "draft");
		const error = ref("");
		const notice = ref("");
		const saving = ref(false);
		const { taskFor} = useBackgroundTasks();
		const task = taskFor(() => props.articleId, () => props.locale);
		const locked = computed(() => task.value?.status === "pending" || task.value?.status === "running");
		const failed = computed(() => task.value?.status === "failed" ? task.value : null);
		const ready = computed(() => task.value?.status === "succeeded" ? task.value : null);
		const dirty = ref(false);
		watch(dirty, (value) => emit("dirty", value));
		function markDirty() {
			dirty.value = true;
		}
		const appliedTaskId = ref("");
		const pendingDraft = computed(() => ready.value && ready.value.id !== appliedTaskId.value && dirty.value ? ready.value : null);
		function applyDraft() {
			const draft = ready.value?.result;
			if (!draft) return;
			title.value = draft.title;
			description.value = draft.description ?? "";
			bodyHtml.value = draft.bodyHtml;
			status.value = "draft";
			appliedTaskId.value = ready.value.id;
			dirty.value = false;
			notice.value = "Borrador de IA cargado. Revísalo, elige el estado y guarda.";
		}
		watch(ready, (value) => {
			if (value && value.id !== appliedTaskId.value && !dirty.value) applyDraft();
		}, { immediate: true });
		const stale = computed(() => Boolean(props.translation) && new Date(props.translation.updatedAt) < new Date(props.sourceUpdatedAt));
		const incomplete = computed(() => !title.value.trim() || !hasContent(bodyHtml.value));
		computed(() => `/api/admin/articles/${props.articleId}/translations/${props.locale}`);
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminRichText = RichText_default;
			_push(`<form${ssrRenderAttrs(mergeProps({ class: "space-y-5" }, _attrs))}>`);
			if (unref(error)) _push(`<p role="alert" class="rounded-lg bg-clay-100 p-3 text-clay-700">${ssrInterpolate(unref(error))}</p>`);
			else _push(`<!---->`);
			if (unref(notice)) _push(`<p role="status" class="text-ink-600">${ssrInterpolate(unref(notice))}</p>`);
			else _push(`<!---->`);
			if (unref(stale)) _push(`<p role="status" class="rounded-lg border border-gold-400 p-3 text-ink-800">El texto en español cambió después de esta traducción.</p>`);
			else _push(`<!---->`);
			if (unref(failed)) _push(`<p role="alert" class="flex flex-wrap items-center gap-3 rounded-lg bg-clay-100 p-3 text-clay-700"><span>El último borrador falló: ${ssrInterpolate(unref(failed).error || "error desconocido")}</span><button type="button" class="${ssrRenderClass("adminButtonSecondary" in _ctx ? _ctx.adminButtonSecondary : unref(adminButtonSecondary))}">Reintentar</button></p>`);
			else _push(`<!---->`);
			if (unref(locked)) _push(`<p role="status" class="rounded-lg border border-sand-300 p-3 text-ink-800"> Generando el borrador… Este idioma queda bloqueado hasta que termine. </p>`);
			else _push(`<!---->`);
			if (unref(pendingDraft)) _push(`<div role="status" class="flex flex-wrap items-center gap-3 rounded-lg border border-gold-400 p-3 text-ink-800"><span>Borrador de IA listo. No se aplicó porque tienes cambios sin guardar.</span><button type="button" data-test="apply-draft" class="${ssrRenderClass("adminButtonSecondary" in _ctx ? _ctx.adminButtonSecondary : unref(adminButtonSecondary))}">Aplicar</button></div>`);
			else _push(`<!---->`);
			_push(`<button type="button" class="${ssrRenderClass("adminButtonSecondary" in _ctx ? _ctx.adminButtonSecondary : unref(adminButtonSecondary))}"${ssrIncludeBooleanAttr(unref(locked)) ? " disabled" : ""}> Generar borrador con IA desde el español </button><div><label${ssrRenderAttr("for", `title-${__props.locale}`)} class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Título</label><input${ssrRenderAttr("id", `title-${__props.locale}`)}${ssrRenderAttr("value", unref(title))}${ssrIncludeBooleanAttr(unref(locked)) ? " disabled" : ""} class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}"></div><div><label${ssrRenderAttr("for", `description-${__props.locale}`)} class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Descripción</label><textarea${ssrRenderAttr("id", `description-${__props.locale}`)} rows="2"${ssrIncludeBooleanAttr(unref(locked)) ? " disabled" : ""} class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}">${ssrInterpolate(unref(description))}</textarea></div><div><label${ssrRenderAttr("for", `status-${__props.locale}`)} class="${ssrRenderClass("adminLabel" in _ctx ? _ctx.adminLabel : unref(adminLabel))}">Estado</label><select${ssrRenderAttr("id", `status-${__props.locale}`)}${ssrIncludeBooleanAttr(unref(locked)) ? " disabled" : ""} class="${ssrRenderClass("adminField" in _ctx ? _ctx.adminField : unref(adminField))}"><option value="draft"${ssrIncludeBooleanAttr(Array.isArray(unref(status)) ? ssrLooseContain(unref(status), "draft") : ssrLooseEqual(unref(status), "draft")) ? " selected" : ""}>Borrador (se muestra el español)</option><option value="published"${ssrIncludeBooleanAttr(Array.isArray(unref(status)) ? ssrLooseContain(unref(status), "published") : ssrLooseEqual(unref(status), "published")) ? " selected" : ""}>Publicado</option></select></div>`);
			_push(ssrRenderComponent(_component_AdminRichText, {
				modelValue: unref(bodyHtml),
				"onUpdate:modelValue": ($event) => isRef(bodyHtml) ? bodyHtml.value = $event : null,
				label: "Texto",
				"read-only": unref(locked),
				onUserEdit: markDirty
			}, null, _parent));
			_push(`<div class="flex flex-wrap gap-3"><button type="submit" class="${ssrRenderClass("adminButton" in _ctx ? _ctx.adminButton : unref(adminButton))}"${ssrIncludeBooleanAttr(unref(locked) || unref(saving) || unref(incomplete)) ? " disabled" : ""}>${ssrInterpolate(unref(saving) ? "Guardando…" : "Guardar traducción")}</button>`);
			if (__props.translation) _push(`<button type="button" class="${ssrRenderClass("adminButtonSecondary" in _ctx ? _ctx.adminButtonSecondary : unref(adminButtonSecondary))}"${ssrIncludeBooleanAttr(unref(locked)) ? " disabled" : ""}>Eliminar traducción</button>`);
			else _push(`<!---->`);
			_push(`</div></form>`);
		};
	}
});
//#endregion
//#region app/components/admin/TranslationEditor.vue
var _sfc_setup$1 = TranslationEditor_vue_vue_type_script_setup_true_lang_default.setup;
TranslationEditor_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/admin/TranslationEditor.vue");
	return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
var TranslationEditor_default = Object.assign(TranslationEditor_vue_vue_type_script_setup_true_lang_default, { __name: "AdminTranslationEditor" });
//#endregion
//#region app/composables/useSaveState.ts
function useSaveState(save) {
	const state = ref("unchanged");
	const changedDuringSave = ref(false);
	/** True while there is text that no save has sent. */
	const unsaved = computed(() => state.value === "modified" || changedDuringSave.value);
	function markModified() {
		if (state.value === "saving") changedDuringSave.value = true;
		else state.value = "modified";
	}
	async function submit() {
		if (state.value !== "modified") return;
		state.value = "saving";
		try {
			await save();
			state.value = changedDuringSave.value ? "modified" : "saved";
		} catch {
			state.value = "modified";
		}
		changedDuringSave.value = false;
	}
	return {
		state,
		unsaved,
		markModified,
		submit
	};
}
//#endregion
//#region app/composables/useUnsavedGuard.ts
/** Asks before the page is left, by navigation or by closing the tab, while there is unsaved text. */
function useUnsavedGuard(unsaved) {
	const confirmLeave = () => !unsaved() || (void 0).confirm("Tienes cambios sin guardar. ¿Salir de la página?");
	onBeforeRouteLeave(() => confirmLeave());
	onBeforeRouteUpdate((to, from) => to.path === from.path || confirmLeave());
}
//#endregion
//#region app/pages/admin/articles/[id]/index.vue?vue&type=script&setup=true&lang.ts
var index_vue_vue_type_script_setup_true_lang_default = /*@__PURE__*/ defineComponent({
	__name: "index",
	__ssrInlineRender: true,
	async setup(__props) {
		let __temp, __restore;
		const route = useRoute$1();
		const backgroundTasks = useBackgroundTasks();
		const router = useRouter();
		const id = String(route.params.id);
		const isNew = id === "new";
		useHead$1({
			title: isNew ? "Admin · Nuevo artículo" : "Admin · Editar artículo",
			meta: [{
				name: "robots",
				content: "noindex"
			}]
		});
		const article = ref({
			title: "",
			slug: "",
			description: null,
			image: null,
			author: null,
			category: "news",
			status: "draft",
			bodyHtml: ""
		});
		const textUpdatedAt = ref("");
		const error = ref("");
		const loadFailed = ref(false);
		const TABS = [
			{
				code: "es",
				label: "Español"
			},
			{
				code: "en",
				label: "English"
			},
			{
				code: "pt",
				label: "Português"
			}
		];
		const tab = ref("es");
		const translations = ref([]);
		const translationFor = (locale) => translations.value.find((entry) => entry.locale === locale) ?? null;
		function replaceTranslation(locale, translation) {
			translations.value = [...translations.value.filter((entry) => entry.locale !== locale), ...translation ? [translation] : []];
		}
		if (!isNew) {
			const requestFetch = useRequestFetch();
			const { data, error: fetchError } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`admin-article-${id}`, () => requestFetch(`/api/admin/articles/${id}`))), __temp = await __temp, __restore(), __temp);
			if (data.value) {
				const { textUpdatedAt: changed, ...fields } = data.value;
				article.value = fields;
				textUpdatedAt.value = changed;
			}
			loadFailed.value = Boolean(fetchError.value);
			if (!fetchError.value) {
				const { data: saved, error: translationsError } = ([__temp, __restore] = withAsyncContext(() => useAsyncData(`admin-translations-${id}`, () => requestFetch(`/api/admin/articles/${id}/translations`))), __temp = await __temp, __restore(), __temp);
				translations.value = saved.value?.translations ?? [];
				loadFailed.value = Boolean(translationsError.value);
				[__temp, __restore] = withAsyncContext(() => backgroundTasks.refresh(requestFetch).catch(() => {})), await __temp, __restore();
			}
		}
		const { state, unsaved, markModified, submit } = useSaveState(async () => {
			error.value = "";
			try {
				if (isNew) {
					const { article: created } = await $fetch$2("/api/admin/articles", {
						method: "POST",
						body: article.value
					});
					await router.push(`/admin/articles/${created.id}`);
				} else {
					const { article: saved } = await $fetch$2(`/api/admin/articles/${id}`, {
						method: "PATCH",
						body: article.value
					});
					textUpdatedAt.value = saved.textUpdatedAt;
				}
			} catch (err) {
				error.value = errorMessage(err, "No se pudo guardar el artículo");
				throw err;
			}
		});
		const dirtyTranslations = reactive({
			en: false,
			pt: false
		});
		useUnsavedGuard(() => unsaved.value || dirtyTranslations.en || dirtyTranslations.pt);
		function update(value) {
			article.value = value;
			markModified();
		}
		return (_ctx, _push, _parent, _attrs) => {
			const _component_AdminBreadcrumb = AdminBreadcrumb_default;
			const _component_AdminArticleForm = ArticleForm_default;
			const _component_AdminTranslationEditor = TranslationEditor_default;
			_push(`<main${ssrRenderAttrs(mergeProps({ class: "mx-auto max-w-3xl px-5 py-10" }, _attrs))}>`);
			_push(ssrRenderComponent(_component_AdminBreadcrumb, { items: [
				{ label: "Admin" },
				{
					label: "Artículos",
					to: "/admin/articles"
				},
				{ label: isNew ? "Nuevo" : "Editar" }
			] }, null, _parent));
			_push(`<h1 class="mb-8 font-display text-4xl text-ink-900">${ssrInterpolate(isNew ? "Nuevo artículo" : "Editar artículo")}</h1>`);
			if (unref(loadFailed)) _push(`<p role="alert" class="text-clay-700">No se pudo cargar este artículo.</p>`);
			else {
				_push(`<!--[-->`);
				if (!isNew) {
					_push(`<div role="tablist" aria-label="Idioma" class="mb-8 flex gap-2 border-b border-sand-200"><!--[-->`);
					ssrRenderList(TABS, (entry) => {
						_push(`<button${ssrRenderAttr("id", `tab-${entry.code}`)} type="button" role="tab"${ssrRenderAttr("aria-selected", unref(tab) === entry.code)}${ssrRenderAttr("aria-controls", `panel-${entry.code}`)} class="${ssrRenderClass([unref(tab) === entry.code ? "border-b-2 border-clay-600 text-clay-600" : "text-ink-600", "cursor-pointer px-4 py-2 text-sm font-bold"])}">${ssrInterpolate(entry.label)} `);
						if (translationFor(entry.code)) _push(`<span class="font-normal"> (${ssrInterpolate(translationFor(entry.code).status === "published" ? "publicado" : "borrador")}) </span>`);
						else _push(`<!---->`);
						_push(`</button>`);
					});
					_push(`<!--]--></div>`);
				} else _push(`<!---->`);
				_push(`<div id="panel-es" role="tabpanel" style="${ssrRenderStyle(unref(tab) === "es" ? null : { display: "none" })}">`);
				_push(ssrRenderComponent(_component_AdminArticleForm, {
					"model-value": unref(article),
					"is-new": isNew,
					"save-state": unref(state),
					error: unref(error),
					"onUpdate:modelValue": update,
					onSave: unref(submit)
				}, null, _parent));
				_push(`</div>`);
				if (!isNew) {
					_push(`<!--[-->`);
					ssrRenderList(["en", "pt"], (locale) => {
						_push(`<div${ssrRenderAttr("id", `panel-${locale}`)} role="tabpanel" style="${ssrRenderStyle(unref(tab) === locale ? null : { display: "none" })}">`);
						_push(ssrRenderComponent(_component_AdminTranslationEditor, {
							"article-id": unref(id),
							locale,
							translation: translationFor(locale),
							"source-updated-at": unref(textUpdatedAt),
							onDirty: ($event) => unref(dirtyTranslations)[locale] = $event,
							onSaved: ($event) => replaceTranslation(locale, $event),
							onDeleted: ($event) => replaceTranslation(locale)
						}, null, _parent));
						_push(`</div>`);
					});
					_push(`<!--]-->`);
				} else _push(`<!---->`);
				_push(`<!--]-->`);
			}
			_push(`</main>`);
		};
	}
});
//#endregion
//#region app/pages/admin/articles/[id]/index.vue
var _sfc_setup = index_vue_vue_type_script_setup_true_lang_default.setup;
index_vue_vue_type_script_setup_true_lang_default.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/admin/articles/[id]/index.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};
var _id__default = index_vue_vue_type_script_setup_true_lang_default;

export { _id__default as default };
//# sourceMappingURL=_id_-DeR147_C.mjs.map
