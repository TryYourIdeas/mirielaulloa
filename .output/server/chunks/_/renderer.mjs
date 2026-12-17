import { ag as useOgImageRuntimeConfig, ap as buildOgImageUrl, aq as getNitroOrigin, a1 as logger, an as fetchWithEvent, al as withQuery, B as createError } from '../nitro/nitro.mjs';
import playwright from 'playwright';
import { toValue } from 'vue';
import { g as getFetchTimeout } from './fetchTimeout.mjs';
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

async function createBrowser(_event) {
  return await playwright.chromium.launch({
    headless: true,
    timeout: 15e3
  });
}

function isPlaywrightPage(page) {
  return typeof page.setViewportSize === "function";
}
async function setViewport(page, width, height) {
  if (isPlaywrightPage(page)) {
    await page.setViewportSize({ width, height });
  } else {
    await page.setViewport({ width, height });
  }
}
async function waitForIdle(page) {
  if (isPlaywrightPage(page)) {
    await page.waitForLoadState("networkidle");
  } else {
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
}
async function gotoWithIdle(page, url, timeout) {
  if (isPlaywrightPage(page)) {
    await page.goto(url, { timeout, waitUntil: "networkidle" });
  } else {
    await page.goto(url, { timeout, waitUntil: "networkidle0" });
  }
}
async function waitForDelay(page, ms) {
  if (isPlaywrightPage(page)) {
    await page.waitForTimeout(ms);
  } else {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }
}
async function takeScreenshot(page, selector, options) {
  const puppeteerOptions = { ...options };
  if (!isPlaywrightPage(page)) {
    delete puppeteerOptions.animations;
  }
  if (selector) {
    if (isPlaywrightPage(page)) {
      return await page.locator(selector).screenshot(puppeteerOptions);
    } else {
      const element = await page.$(selector);
      if (!element) {
        throw new Error(`Element not found: ${selector}`);
      }
      return await element.screenshot(puppeteerOptions);
    }
  }
  return await page.screenshot(puppeteerOptions);
}
async function createScreenshot({ basePath, e, options, extension, timings }, browser) {
  const runtimeConfig = useOgImageRuntimeConfig(e);
  const { colorPreference, defaults, security } = runtimeConfig;
  const path = options.component === "PageScreenshot" ? basePath : buildOgImageUrl(options, "html", false, defaults, security?.secret || void 0).url;
  let page;
  if (typeof browser.newPage === "function" && browser.newPage.length === 0) {
    page = await browser.newPage();
    if (colorPreference) {
      await page.emulateMediaFeatures?.([
        { name: "prefers-color-scheme", value: colorPreference }
      ]);
    }
  } else {
    page = await browser.newPage({
      colorScheme: colorPreference || "no-preference",
      baseURL: getNitroOrigin(e)
    });
  }
  try {
    if (options.html) {
      logger.warn("The `html` option is deprecated and will be removed in the next major version. Use a Vue component instead.");
    }
    if (false && !options.html) ;
    await setViewport(
      page,
      toValue(options.width) || 1200,
      toValue(options.height) || 600
    );
    if (options.html) {
      const html = options.html;
      if (isPlaywrightPage(page)) {
        await page.evaluate((html2) => {
          document.open("text/html");
          document.write(html2);
          document.close();
        }, html);
        await waitForIdle(page);
      } else {
        await page.setContent(html, { waitUntil: "networkidle0" });
      }
    } else {
      const url = isPlaywrightPage(page) ? withQuery(path, options.props || {}) : `${getNitroOrigin(e)}${withQuery(path, options.props || {})}`;
      await gotoWithIdle(page, url, 1e4);
    }
    const screenshotOptions = {
      timeout: 1e4,
      animations: "disabled",
      type: extension === "png" ? "png" : "jpeg"
    };
    const _options = options.screenshot || {};
    if (_options.delay)
      await waitForDelay(page, _options.delay);
    if (_options.mask) {
      await page.evaluate((mask) => {
        for (const el of document.querySelectorAll(mask))
          el.style.display = "none";
      }, _options.mask);
    }
    return await timings.measure("render-browser", () => takeScreenshot(page, _options.selector, screenshotOptions));
  } finally {
    await page.close();
  }
}

const BrowserRenderer = {
  name: "browser",
  supportedFormats: ["png", "jpeg", "jpg"],
  async debug() {
    return {};
  },
  async createImage(ctx) {
    const browser = await createBrowser(ctx.e);
    const screenshot = await createScreenshot(ctx, browser).catch((e) => e);
    await browser.close();
    if (screenshot instanceof Error) {
      return createError({
        statusCode: 400,
        cause: screenshot,
        statusMessage: `[Nuxt OG Image] Failed to create screenshot ${screenshot.message}.`
      });
    }
    return screenshot;
  }
};

export { BrowserRenderer as default };
//# sourceMappingURL=renderer.mjs.map
