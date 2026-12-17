import { a0 as htmlPayloadCache, a1 as logger, B as createError, a2 as extractSocialPreviewTags, a3 as emojiCache, a4 as $fetch, a5 as fetchIsland, a6 as prefixStorage, a7 as withTrailingSlash, a8 as useStorage, a9 as getEventQuery, aa as handleCacheHeaders, ab as setHeaders, ac as setHeader, ad as logger$1, ae as resolveContext, af as H3Error, ag as useOgImageRuntimeConfig, ah as getRequestHost, ai as getSiteConfig, d as defineEventHandler } from '../../../nitro/nitro.mjs';
import { parse } from 'devalue';
import { c as createHead } from '../../../_/server.mjs';
import { g as getFetchTimeout } from '../../../_/fetchTimeout.mjs';
import { renderSSRHead } from 'unhead/server';
import { fnv1a64Base36 } from 'fnv1a-64';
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
import 'vue';

const PAYLOAD_REGEX = /<script.+id="nuxt-og-image-options"[^>]*>(.+?)<\/script>/;
function extractOptionsFromHtml(html) {
  const match = String(html).match(PAYLOAD_REGEX);
  if (!match?.[1])
    return [];
  return parse(match[1]);
}
async function doFetchWithErrorHandling(fetch, path) {
  const res = await fetch(path, {
    redirect: "follow",
    headers: {
      accept: "text/html"
    }
  }).catch((err) => {
    return err;
  });
  let errorDescription;
  if (res.status >= 300 && res.status < 400) {
    if (res.headers.has("location")) {
      return await doFetchWithErrorHandling(fetch, res.headers.get("location") || "");
    }
    errorDescription = `${res.status} redirected to ${res.headers.get("location") || "unknown"}`;
  } else if (res.status >= 400) {
    errorDescription = `${res.status} error: ${res.statusText}`;
  }
  if (errorDescription) {
    return [null, createError({
      statusCode: 500,
      statusMessage: `[Nuxt OG Image] Failed to parse \`${path}\` for og-image extraction. ${errorDescription}`
    })];
  }
  return [res._data || await res.text(), null];
}
async function fetchPathHtmlAndExtractOptions(e, path, cacheKey) {
  const cachedHtmlPayload = await htmlPayloadCache.getItem(cacheKey);
  if (cachedHtmlPayload && cachedHtmlPayload.expiresAt > Date.now())
    return cachedHtmlPayload.value;
  let [html, err] = await doFetchWithErrorHandling(e.fetch, path);
  if (err) {
    logger.warn(err);
  }
  if (!html) {
    const [fallbackHtml, err2] = await doFetchWithErrorHandling(globalThis.$fetch.raw, path);
    if (err2) {
      return err2;
    }
    html = fallbackHtml;
  }
  if (!html) {
    return createError({
      statusCode: 500,
      statusMessage: `[Nuxt OG Image] Failed to read the path ${path} for og-image extraction, returning no HTML.`
    });
  }
  const [root, images] = extractSocialPreviewTags(html);
  const options = extractOptionsFromHtml(html);
  const payload = {
    options,
    socialPreview: { root, images }
  };
  if (payload) {
    await htmlPayloadCache.setItem(cacheKey, {
      // 60 minutes for prerender, 10 seconds for runtime
      expiresAt: Date.now() + 1e3 * (10),
      value: payload
    });
  }
  return payload;
}

const resolvedFonts = [{"family":"Inter","src":"/_og-static-fonts/inter-400-latin.ttf","weight":400,"style":"normal","satoriSrc":"/_og-static-fonts/inter-400-latin.ttf","absolutePath":"/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/public/_og-fonts/inter-400-latin.ttf","fallback":true},{"family":"Inter","src":"/_og-static-fonts/inter-700-latin.ttf","weight":700,"style":"normal","satoriSrc":"/_og-static-fonts/inter-700-latin.ttf","absolutePath":"/mnt/data/sources/mirielaulloa/node_modules/nuxt-og-image/dist/runtime/public/_og-fonts/inter-700-latin.ttf","fallback":true}];

const EMOJI_CODEPOINT_TO_NAME = {
  // Faces - most popular
  "1f600": "grinning-face",
  "1f603": "grinning-face-with-big-eyes",
  "1f604": "grinning-face-with-smiling-eyes",
  "1f601": "beaming-face-with-smiling-eyes",
  "1f606": "grinning-squinting-face",
  "1f605": "grinning-face-with-sweat",
  "1f602": "face-with-tears-of-joy",
  "1f923": "rolling-on-the-floor-laughing",
  "1f60a": "smiling-face-with-smiling-eyes",
  "1f607": "smiling-face-with-halo",
  "1f970": "smiling-face-with-hearts",
  "1f60d": "smiling-face-with-heart-eyes",
  "1f929": "star-struck",
  "1f618": "face-blowing-a-kiss",
  "1f617": "kissing-face",
  "1f619": "kissing-face-with-smiling-eyes",
  "1f61a": "kissing-face-with-closed-eyes",
  "1f60b": "face-savoring-food",
  "1f61b": "face-with-tongue",
  "1f61c": "winking-face-with-tongue",
  "1f92a": "zany-face",
  "1f61d": "squinting-face-with-tongue",
  "1f911": "money-mouth-face",
  "1f917": "smiling-face-with-open-hands",
  "1f92d": "face-with-hand-over-mouth",
  "1f92b": "shushing-face",
  "1f914": "thinking-face",
  "1f910": "zipper-mouth-face",
  "1f928": "face-with-raised-eyebrow",
  "1f610": "neutral-face",
  "1f611": "expressionless-face",
  "1f636": "face-without-mouth",
  "1f60f": "smirking-face",
  "1f612": "unamused-face",
  "1f644": "face-with-rolling-eyes",
  "1f62c": "grimacing-face",
  "1f925": "lying-face",
  "1f60c": "relieved-face",
  "1f614": "pensive-face",
  "1f62a": "sleepy-face",
  "1f924": "drooling-face",
  "1f634": "sleeping-face",
  "1f637": "face-with-medical-mask",
  "1f912": "face-with-thermometer",
  "1f915": "face-with-head-bandage",
  "1f922": "nauseated-face",
  "1f92e": "face-vomiting",
  "1f927": "sneezing-face",
  "1f975": "hot-face",
  "1f976": "cold-face",
  "1f974": "woozy-face",
  "1f635": "knocked-out-face",
  "1f92f": "exploding-head",
  "1f920": "cowboy-hat-face",
  "1f973": "partying-face",
  "1f60e": "smiling-face-with-sunglasses",
  "1f913": "nerd-face",
  "1f9d0": "face-with-monocle",
  // Gestures
  "1f44b": "waving-hand",
  "1f44d": "thumbs-up",
  "1f44e": "thumbs-down",
  "1f44f": "clapping-hands",
  "1f64c": "raising-hands",
  "1f64f": "folded-hands",
  "1f4aa": "flexed-biceps",
  "270c": "victory-hand",
  "1f91e": "crossed-fingers",
  "1f918": "sign-of-the-horns",
  "1f919": "call-me-hand",
  "1f448": "backhand-index-pointing-left",
  "1f449": "backhand-index-pointing-right",
  "1f446": "backhand-index-pointing-up",
  "1f447": "backhand-index-pointing-down",
  "261d": "index-pointing-up",
  "270b": "raised-hand",
  "1f91a": "raised-back-of-hand",
  "1f590": "hand-with-fingers-splayed",
  "1f596": "vulcan-salute",
  "1f44c": "ok-hand",
  // Hearts & Symbols
  "2764": "red-heart",
  "1f9e1": "orange-heart",
  "1f49b": "yellow-heart",
  "1f49a": "green-heart",
  "1f499": "blue-heart",
  "1f49c": "purple-heart",
  "1f5a4": "black-heart",
  "1f90d": "white-heart",
  "1f90e": "brown-heart",
  "1f494": "broken-heart",
  "1f495": "two-hearts",
  "1f496": "sparkling-heart",
  "1f497": "growing-heart",
  "1f498": "heart-with-arrow",
  "1f49d": "heart-with-ribbon",
  "1f49e": "revolving-hearts",
  "1f49f": "heart-decoration",
  // Popular Objects & Symbols
  "1f680": "rocket",
  "26a1": "high-voltage",
  "1f525": "fire",
  "2728": "sparkles",
  "1f31f": "glowing-star",
  "2b50": "star",
  "1f4a5": "collision",
  "1f4a1": "light-bulb",
  "1f389": "party-popper",
  "1f38a": "confetti-ball",
  "1f381": "wrapped-gift",
  "1f3c6": "trophy",
  "1f3c5": "1st-place-medal",
  "1f947": "1st-place-medal",
  "1f4af": "hundred-points",
  "2705": "check-mark-button",
  "274c": "cross-mark",
  "2714": "check-mark",
  "2795": "plus",
  "2796": "minus",
  "2716": "multiply",
  "27a1": "right-arrow",
  "2b05": "left-arrow",
  "2b06": "up-arrow",
  "2b07": "down-arrow",
  // Tech & Work
  "1f4bb": "laptop",
  "1f4f1": "mobile-phone",
  "2699": "gear",
  "1f527": "wrench",
  "1f528": "hammer",
  "1f529": "nut-and-bolt",
  "1f6e0": "hammer-and-wrench",
  "1f4e6": "package",
  "1f4dd": "memo",
  "1f4c8": "chart-increasing",
  "1f4c9": "chart-decreasing",
  "1f4ca": "bar-chart",
  "1f4cb": "clipboard",
  "1f4cc": "pushpin",
  "1f4cd": "round-pushpin",
  "1f4ce": "paperclip",
  "1f4cf": "straight-ruler",
  "1f4d0": "triangular-ruler",
  "1f50d": "magnifying-glass-tilted-left",
  "1f50e": "magnifying-glass-tilted-right",
  "1f512": "locked",
  "1f513": "unlocked",
  // Nature & Weather
  "2600": "sun",
  "1f31e": "sun-with-face",
  "1f319": "crescent-moon",
  "1f308": "rainbow",
  "2601": "cloud",
  "26c5": "sun-behind-cloud",
  "1f327": "cloud-with-rain",
  "26c8": "cloud-with-lightning-and-rain",
  "1f329": "cloud-with-lightning",
  "2744": "snowflake",
  "1f4a7": "droplet",
  "1f30a": "water-wave",
  // Animals
  "1f436": "dog-face",
  "1f431": "cat-face",
  "1f42d": "mouse-face",
  "1f430": "rabbit-face",
  "1f43b": "bear",
  "1f43c": "panda",
  "1f428": "koala",
  "1f42f": "tiger-face",
  "1f981": "lion",
  "1f984": "unicorn",
  "1f98b": "butterfly",
  "1f41d": "honeybee",
  "1f577": "spider",
  "1f427": "penguin",
  "1f426": "bird",
  "1f985": "eagle",
  "1f419": "octopus",
  "1f422": "turtle",
  "1f40d": "snake",
  "1f409": "dragon",
  "1f432": "dragon-face",
  // Food
  "1f34e": "red-apple",
  "1f34a": "tangerine",
  "1f34b": "lemon",
  "1f34c": "banana",
  "1f34d": "pineapple",
  "1f347": "grapes",
  "1f353": "strawberry",
  "1f352": "cherries",
  "1f351": "peach",
  "1f349": "watermelon",
  "1f96d": "mango",
  "1f951": "avocado",
  "1f955": "carrot",
  "1f33d": "ear-of-corn",
  "1f336": "hot-pepper",
  "1f355": "pizza",
  "1f354": "hamburger",
  "1f35f": "french-fries",
  "1f32d": "hot-dog",
  "1f32e": "taco",
  "1f32f": "burrito",
  "1f37f": "popcorn",
  "1f36a": "cookie",
  "1f382": "birthday-cake",
  "1f370": "shortcake",
  "1f36b": "chocolate-bar",
  "1f36c": "candy",
  "1f36d": "lollipop",
  "1f369": "doughnut",
  "1f366": "soft-ice-cream",
  "1f36f": "honey-pot",
  "2615": "hot-beverage",
  "1f375": "teacup-without-handle",
  "1f37a": "beer-mug",
  "1f37b": "clinking-beer-mugs",
  "1f377": "wine-glass",
  "1f378": "cocktail-glass"
};

const RE_VARIATION_SELECTOR = /-fe0f$/i;
const RE_MATCH_EMOJIS = /(?:\p{Extended_Pictographic}|[\d#*]\uFE0F\u20E3|\p{Regional_Indicator}{2})(?:\p{Emoji_Modifier}|\uFE0F|\u200D[\p{Extended_Pictographic}\p{Emoji}])*/gu;
function getEmojiIconNames(codePoint, _emojiSet) {
  const baseCodePoint = codePoint.replace(RE_VARIATION_SELECTOR, "");
  const knownName = EMOJI_CODEPOINT_TO_NAME[codePoint] || EMOJI_CODEPOINT_TO_NAME[baseCodePoint];
  if (knownName) {
    return [knownName];
  }
  return [codePoint, baseCodePoint, `u${baseCodePoint}`].filter((v, i, a) => a.indexOf(v) === i);
}
function getEmojiCodePoint(emoji) {
  return Array.from(emoji, (char) => char.codePointAt(0).toString(16)).join("-");
}

async function getEmojiSvg(ctx, emojiChar) {
  const emojiSet = ctx.options.emojis;
  const codePoint = getEmojiCodePoint(emojiChar);
  const possibleNames = getEmojiIconNames(codePoint);
  let svg = null;
  for (const iconName of possibleNames) {
    const key = ["1", emojiSet, iconName].join("|");
    if (await emojiCache.hasItem(key)) {
      svg = await emojiCache.getItem(key);
      if (svg)
        break;
    }
  }
  if (!svg) {
    const timeout = getFetchTimeout(ctx.runtimeConfig);
    const deadline = AbortSignal.timeout(timeout);
    const endTiming = ctx.timings.start("emoji-fetch");
    try {
      for (const iconName of possibleNames) {
        if (deadline.aborted)
          break;
        try {
          svg = await $fetch(`https://api.iconify.design/${emojiSet}/${iconName}.svg`, {
            responseType: "text",
            retry: 0,
            signal: deadline,
            timeout
          });
          if (svg && svg !== "404") {
            const key = ["1", emojiSet, iconName].join("|");
            await emojiCache.setItem(key, svg);
            break;
          }
        } catch {
          svg = null;
        }
      }
    } finally {
      endTiming();
    }
  }
  if (svg) {
    return svg.replace("<svg ", '<svg data-emoji style="margin: 0 .05em 0 .15em; vertical-align: -0.1em;" ');
  }
  return null;
}

const RE_SVG_ID_ATTR = /\bid="([^"]+)"/g;
const RE_HTML_TEXT_CONTENT = />([^<]*)</g;
const RE_REGEX_SPECIAL_CHARS = /[.*+?^${}()|[\]\\]/g;
let emojiCounter = 0;
function wrapDefsElements(svg) {
  const defsElements = ["linearGradient", "radialGradient", "filter", "clipPath", "mask", "pattern"];
  const defsRegex = new RegExp(`<(${defsElements.join("|")})[\\s\\S]*?<\\/\\1>`, "g");
  if (svg.includes("<defs>") || svg.includes("<defs ")) {
    return svg;
  }
  const foundDefs = [];
  let result = svg.replace(defsRegex, (match) => {
    foundDefs.push(match);
    return "";
  });
  if (foundDefs.length > 0) {
    const svgTagEnd = result.indexOf(">") + 1;
    result = `${result.slice(0, svgTagEnd)}<defs>${foundDefs.join("")}</defs>${result.slice(svgTagEnd)}`;
  }
  return result;
}
function makeIdsUnique(svg) {
  const prefix = `e${emojiCounter++}_`;
  const ids = /* @__PURE__ */ new Set();
  svg.replace(RE_SVG_ID_ATTR, (_, id) => {
    ids.add(id);
    return "";
  });
  let result = svg;
  for (const id of ids) {
    result = result.replace(new RegExp(`id="${id}"`, "g"), `id="${prefix}${id}"`).replace(new RegExp(`url\\(#${id}\\)`, "g"), `url(#${prefix}${id})`).replace(new RegExp(`href="#${id}"`, "g"), `href="#${prefix}${id}"`);
  }
  return result;
}
async function applyEmojis(ctx, island) {
  if (!island.html || !ctx.options.emojis)
    return;
  const matches = [...island.html.matchAll(RE_MATCH_EMOJIS)];
  if (!matches.length)
    return;
  const emojiToSvg = /* @__PURE__ */ new Map();
  const uniqueEmojis = [...new Set(matches.map((m) => m[0]))];
  await Promise.all(uniqueEmojis.map(async (emoji) => {
    let svg = await getEmojiSvg(ctx, emoji);
    if (svg) {
      svg = makeIdsUnique(svg);
      svg = wrapDefsElements(svg);
    }
    emojiToSvg.set(emoji, svg ?? null);
  }));
  let html = island.html;
  html = html.replace(RE_HTML_TEXT_CONTENT, (fullMatch, textContent) => {
    if (!textContent)
      return fullMatch;
    let newTextContent = textContent;
    for (const [emoji, svg] of emojiToSvg) {
      if (svg) {
        const escaped = emoji.replace(RE_REGEX_SPECIAL_CHARS, "\\$&");
        newTextContent = newTextContent.replace(new RegExp(escaped, "g"), svg);
      }
    }
    return `>${newTextContent}<`;
  });
  island.html = html;
}

const RE_SCRIPT_TAG = /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi;
async function html(ctx) {
  const { options } = ctx;
  const fonts = resolvedFonts;
  if (!options.component) {
    throw createError({
      statusCode: 500,
      statusMessage: `[Nuxt OG Image] Rendering an invalid component. Received options: ${JSON.stringify(options)}.`
    });
  }
  const islandTimeout = ctx.runtimeConfig.security?.renderTimeout ?? 15e3;
  const island = await fetchIsland(ctx.e, ctx.options.component, typeof ctx.options.props !== "undefined" ? ctx.options.props : ctx.options, islandTimeout);
  const head = createHead();
  head.push(island.head);
  let defaultFontFamily = "sans-serif";
  const firstFont = fonts[0];
  if (firstFont)
    defaultFontFamily = firstFont.family.replaceAll("+", " ");
  await applyEmojis(ctx, island);
  let html2 = island.html;
  const scale = options.props?.scale || 1;
  const scaledWidth = Math.round(Number(options.width) * scale);
  const scaledHeight = Math.round(Number(options.height) * scale);
  const fontFaces = fonts.map((font) => {
    const ext = font.src.split(".").pop()?.toLowerCase();
    const format = ext === "woff2" ? "woff2" : ext === "woff" ? "woff" : "truetype";
    return `@font-face {
  font-family: '${font.family.replaceAll("+", " ")}';
  font-style: ${font.style};
  font-weight: ${font.weight};
  src: url('${font.src}') format('${format}');
}`;
  }).join("\n");
  const bgColor = options.props?.colorMode === "dark" ? "#1b1b1b" : "#fff";
  head.push({
    style: [
      {
        innerHTML: `/* reset */
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
img, svg { display: block; max-width: 100%; }

/* viewport */
html, body {
  width: ${scaledWidth}px;
  height: ${scaledHeight}px;
  overflow: hidden;
  font-family: '${defaultFontFamily}', sans-serif;
  background-color: ${bgColor};
}

/* scale wrapper */
.og-scale-wrapper {
  transform: scale(${scale});
  transform-origin: top left;
  width: ${options.width}px;
  height: ${options.height}px;
}
.og-scale-wrapper > :first-child {
  width: 100%;
  height: 100%;
}

/* match satori flex defaults for divs */
div { display: flex; }
div:has(div, p, ul, ol, li, blockquote, pre, hr, table, dl) {
  flex-direction: column;
}
div:not(:has(div, p, ul, ol, li, blockquote, pre, hr, table, dl)) {
  flex-wrap: wrap;
  gap: 12px;
}

svg[data-emoji] { display: inline-block; }

/* fonts */
${fontFaces}`
      }
    ],
    meta: [
      { charset: "utf-8" }
    ]
  });
  RE_SCRIPT_TAG.lastIndex = 0;
  html2 = html2.replaceAll(RE_SCRIPT_TAG, "");
  const headChunk = await renderSSRHead(head);
  return `<!DOCTYPE html>
<html ${headChunk.htmlAttrs}>
<head>${headChunk.headTags}</head>
<body ${headChunk.bodyAttrs}>${headChunk.bodyTagsOpen}<div class="og-scale-wrapper" data-v-inspector-ignore="true">${html2}</div>${headChunk.bodyTags}</body>
</html>`;
}

function safeCompare(a, b) {
  if (a.length !== b.length)
    return false;
  let mismatch = 0;
  for (let i = 0; i < a.length; i++)
    mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return mismatch === 0;
}
function warnCacheBackendUnreachable(ctx, baseCacheKey, e) {
  if (ctx._nitro._ogImageCacheBackendWarned)
    return;
  ctx._nitro._ogImageCacheBackendWarned = true;
  logger$1.warn(`[Nuxt OG Image] Cache backend "${baseCacheKey}" unreachable, continuing without cache: ${e?.message || e}`);
}
async function useOgImageBufferCache(ctx, options) {
  const maxAge = Number(options.cacheMaxAgeSeconds);
  const intentionallyEnabled = maxAge > 0;
  let enabled = intentionallyEnabled;
  const cache = prefixStorage(useStorage(), withTrailingSlash(options.baseCacheKey || "/"));
  const key = ctx.key;
  let cachedItem = false;
  if (enabled) {
    const hasItem = await cache.hasItem(key).catch((e) => {
      enabled = false;
      warnCacheBackendUnreachable(ctx, options.baseCacheKey, e);
      return false;
    });
    const entry = hasItem ? await cache.getItem(key).catch((e) => {
      enabled = false;
      warnCacheBackendUnreachable(ctx, options.baseCacheKey, e);
      return null;
    }) : null;
    if (entry) {
      const { value, expiresAt, headers } = entry;
      const purgeValue = getEventQuery(ctx.e).purge;
      if (typeof purgeValue !== "undefined") {
        if (options.secret && !safeCompare(String(purgeValue), options.secret)) {
          return createError({
            statusCode: 403,
            statusMessage: "[Nuxt OG Image] Invalid purge token. Provide the signing secret as ?purge=<secret>."
          });
        }
        await cache.removeItem(key).catch((err) => {
        });
      } else if (expiresAt > Date.now()) {
        cachedItem = Buffer.from(value, "base64");
        if (handleCacheHeaders(ctx.e, {
          modifiedTime: new Date(headers["last-modified"]),
          etag: headers.etag,
          maxAge
        })) {
          return;
        }
        setHeaders(ctx.e, headers);
        setHeader(ctx.e, "X-OG-Cache", "HIT");
      } else {
        await cache.removeItem(key).catch((err) => {
        });
      }
    }
  }
  if (!enabled && true) {
    setHeader(ctx.e, "Cache-Control", "no-cache, no-store, must-revalidate");
    setHeader(ctx.e, "Pragma", "no-cache");
    setHeader(ctx.e, "Expires", "0");
  }
  return {
    enabled,
    cachedItem,
    async update(item) {
      setHeader(ctx.e, "X-OG-Cache", enabled ? "MISS" : "DISABLED");
      if (!enabled)
        return;
      const value = Buffer.from(item).toString("base64");
      const headers = {
        // avoid multi-tenancy cache issues
        "Vary": "accept-encoding, host",
        "etag": `W/"${fnv1a64Base36(value)}"`,
        "last-modified": (/* @__PURE__ */ new Date()).toUTCString(),
        "cache-control": `public, max-age=${maxAge}, s-maxage=${maxAge}, immutable`
      };
      setHeaders(ctx.e, headers);
      await cache.setItem(key, {
        value,
        headers,
        expiresAt: Date.now() + maxAge * 1e3
      }).catch((err) => logger$1.warn(`[Nuxt OG Image] Failed to write cache for key "${key}": ${err?.message || err}`));
    }
  };
}

async function imageEventHandler(e) {
  const reqStart = performance.now();
  const ctx = await resolveContext(e).catch((err) => {
    logger$1.error(`resolveContext error for ${e.path}:`, err?.message || err);
    throw err;
  });
  if (ctx instanceof H3Error)
    return ctx;
  const timings = ctx.timings;
  timings.record("resolve-context", performance.now() - reqStart);
  try {
    return await renderOgImage(e, ctx);
  } finally {
    timings.record("total", performance.now() - reqStart);
    const header = timings.header();
    if (header)
      setHeader(e, "Server-Timing", header);
  }
}
async function renderOgImage(e, ctx) {
  const timings = ctx.timings;
  const { isDevToolsContextRequest, extension, renderer } = ctx;
  const { debug, baseCacheKey, security } = useOgImageRuntimeConfig(e);
  if (security?.restrictRuntimeImagesToOrigin) {
    const requestHost = getRequestHost(e, { xForwardedHost: true });
    let requestHostname;
    if (requestHost) {
      try {
        requestHostname = new URL(`http://${requestHost}`).hostname;
      } catch {
        requestHostname = void 0;
      }
    }
    const isLoopback = !!security.secret && (requestHostname === "localhost" || requestHostname === "127.0.0.1" || requestHostname === "::1");
    if (!isLoopback) {
      const siteHost = new URL(getSiteConfig(e).url).host;
      const allowedHosts = [siteHost, ...security.restrictRuntimeImagesToOrigin.map((o) => {
        try {
          return new URL(o).host;
        } catch {
          return o;
        }
      })];
      if (!requestHost || !allowedHosts.includes(requestHost)) {
        return createError({
          statusCode: 403,
          statusMessage: "[Nuxt OG Image] Host not allowed."
        });
      }
    }
  }
  if ((debug) && isDevToolsContextRequest) {
    setHeader(e, "Content-Type", "application/json");
    const [extract, rendererDebug] = await Promise.all([
      fetchPathHtmlAndExtractOptions(e, ctx.basePath, ctx.key),
      renderer.debug ? renderer.debug(ctx).catch((err) => {
        logger$1.debug(`renderer.debug failed for ${ctx.options.component}: ${err?.message || err}`);
        return {};
      }) : {}
    ]);
    return {
      extract,
      siteUrl: getSiteConfig(e).url,
      ...rendererDebug
    };
  }
  switch (extension) {
    case "html":
      setHeader(e, "Content-Type", `text/html`);
      return html(ctx);
    case "svg": {
      if (!debug && true) {
        return createError({
          statusCode: 404
        });
      }
      if (ctx.renderer.name !== "satori") {
        return createError({
          statusCode: 400,
          statusMessage: `[Nuxt OG Image] Generating ${extension}'s with ${renderer.name} is not supported.`
        });
      }
      setHeader(e, "Content-Type", `image/svg+xml`);
      const debugResult = await ctx.renderer.debug(ctx);
      return debugResult.svg;
    }
    case "png":
    case "jpeg":
    case "jpg":
    case "webp":
      if (!renderer.supportedFormats.includes(extension)) {
        return createError({
          statusCode: 400,
          statusMessage: `[Nuxt OG Image] Generating ${extension}'s with ${renderer.name} is not supported.`
        });
      }
      setHeader(e, "Content-Type", `image/${extension === "jpg" ? "jpeg" : extension}`);
      break;
    default:
      return createError({
        statusCode: 400,
        statusMessage: `[Nuxt OG Image] Invalid request for og.${extension}.`
      });
  }
  const endCacheLookup = timings.start("cache-lookup");
  const cacheApi = await useOgImageBufferCache(ctx, {
    cacheMaxAgeSeconds: ctx.options.cacheMaxAgeSeconds,
    baseCacheKey,
    secret: security?.secret
  }).finally(endCacheLookup);
  if (typeof cacheApi === "undefined") {
    return;
  }
  if (cacheApi instanceof H3Error) {
    return cacheApi;
  }
  let image = cacheApi.cachedItem;
  if (image) {
    timings.record("cache-hit", 0);
  }
  if (!image) {
    const timeout = security?.renderTimeout ?? 15e3;
    let timer;
    const endRender = timings.start("render-total");
    image = await Promise.race([
      renderer.createImage(ctx),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`OG image render timed out after ${timeout}ms`)), timeout);
      })
    ]).catch((err) => {
      if (err?.message?.includes("timed out")) {
        logger$1.error(`renderer.createImage timeout for ${e.path}`);
        return createError({ statusCode: 408, statusMessage: `[Nuxt OG Image] Request timed out while waiting for OG image render.` });
      }
      logger$1.error(`renderer.createImage error for ${e.path}:`, err?.stack || err?.message || err);
      throw err;
    }).finally(() => {
      clearTimeout(timer);
      endRender();
    });
    if (image instanceof H3Error) {
      return image;
    }
    if (!image) {
      return createError({
        statusCode: 500,
        statusMessage: `Failed to generate og.${extension}.`
      });
    }
    await cacheApi.update(image);
  }
  return image;
}

const image = defineEventHandler(imageEventHandler);

export { image as default };
//# sourceMappingURL=image.mjs.map
