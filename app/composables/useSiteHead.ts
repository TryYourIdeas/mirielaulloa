import { useI18n } from "../composables/useI18n";

const FONTS_HREF =
  "https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,300;1,9..144,400;1,9..144,500;1,9..144,600&family=Manrope:wght@400;500;600;700;800&display=swap";

const FAVICON_HREF =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E%F0%9F%AA%A8%3C/text%3E%3C/svg%3E";

const DESCRIPTION =
  "Miriela Ulloa Santana — Geologist, Master of Science and GIS specialist. Geological mapping, mineral resources databases and spatial analysis. Cuba · Chile · Brazil.";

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
export function useSiteHead() {
  const { htmlLang, docTitle } = useI18n();

  useHead(() => ({
    htmlAttrs: {
      lang: htmlLang.value,
    },
    title: docTitle.value,
    meta: [
      { name: "description", content: DESCRIPTION },
      { name: "theme-color", content: "#0c1712" },
    ],
    link: [
      { rel: "icon", href: FAVICON_HREF },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "anonymous",
      },
      { rel: "stylesheet", href: FONTS_HREF },
    ],
  }));
}
