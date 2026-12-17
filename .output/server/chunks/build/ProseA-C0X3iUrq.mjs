import { N as NuxtLink } from '../virtual/entry.mjs';
import { mergeProps, withCtx, renderSlot, useSSRContext } from 'vue';
import { ssrRenderComponent, ssrRenderSlot } from 'vue/server-renderer';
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

//#region node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseA.vue
var _sfc_main = {
	__name: "ProseA",
	__ssrInlineRender: true,
	props: {
		href: {
			type: String,
			default: ""
		},
		target: {
			type: String,
			default: void 0,
			required: false
		}
	},
	setup(__props) {
		const props = __props;
		return (_ctx, _push, _parent, _attrs) => {
			_push(ssrRenderComponent(NuxtLink, mergeProps({
				href: props.href,
				target: props.target
			}, _attrs), {
				default: withCtx((_, _push, _parent, _scopeId) => {
					if (_push) ssrRenderSlot(_ctx.$slots, "default", {}, null, _push, _parent, _scopeId);
					else return [renderSlot(_ctx.$slots, "default")];
				}),
				_: 3
			}, _parent));
		};
	}
};
var _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
	const ssrContext = useSSRContext();
	(ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("../node_modules/@nuxtjs/mdc/dist/runtime/components/prose/ProseA.vue");
	return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=ProseA-C0X3iUrq.mjs.map
