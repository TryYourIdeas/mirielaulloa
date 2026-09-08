/**
 * Nuxt/unhead keeps the SSR `<html lang>` attribute pinned to its default
 * (`en`) regardless of `htmlAttrs` set through `useHead` (both statically in
 * the config and reactively at runtime). The site is trilingual and renders
 * from the `mus-lang` cookie, so patch the final HTML document to carry the
 * correct language for crawlers and no-JS visitors.
 *
 * The client still syncs the attribute after hydration (`useI18n`).
 */
export default defineNitroPlugin((nitroApp) => {
  nitroApp.hooks.hook("render:response", (response, { event }) => {
    if (typeof response.body !== "string") return;
    if (!response.body.startsWith("<!DOCTYPE html>")) return;

    const cookie = parseCookies(event)["mus-lang"];
    const lang = cookie === "en" || cookie === "pt" ? cookie : "es";

    // Only touch the very first <html … lang="en"> of the rendered document.
    response.body = response.body.replace(/<html([^>]*)\slang="en"/, (_, attrs) => `<html${attrs} lang="${lang}"`);
  });
});
