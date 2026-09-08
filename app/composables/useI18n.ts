import { computed } from "vue";
import { translations, type Lang, type SiteCopy } from "../lib/content";

export const LANG_ORDER: readonly Lang[] = ["en", "es", "pt"] as const;

const KEY = "mus-lang";

const DOC_TITLES: Record<Lang, string> = {
  es: "Miriela Ulloa Santana · Geóloga & Especialista GIS",
  en: "Miriela Ulloa Santana · Geologist & GIS Specialist",
  pt: "Miriela Ulloa Santana · Geóloga & Especialista em SIG",
};

function isLang(value: unknown): value is Lang {
  return value === "es" || value === "en" || value === "pt";
}

/**
 * Nuxt/unhead does not reliably keep `<html lang>` in sync: SSR pins it to a
 * default and post-hydration head patches can be stale. We therefore set the
 * attribute explicitly and watch it with a MutationObserver so the value
 * always matches the active language (any stray writer is corrected).
 */
let observerStarted = false;

function enforceHtmlLang(getLang: () => Lang) {
  if (typeof window === "undefined" || typeof MutationObserver === "undefined") return;

  const sync = () => {
    document.documentElement.lang = translations[getLang()].htmlLang;
  };

  if (!observerStarted) {
    observerStarted = true;
    const observer = new MutationObserver(() => {
      const expected = translations[getLang()].htmlLang;
      if (document.documentElement.lang !== expected) {
        document.documentElement.lang = expected;
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["lang"],
    });
    sync();
  }
}

/**
 * SSR-safe language store for the trilingual (ES/EN/PT) one-page site.
 *
 * - Reads the visitor's saved language from the `mus-lang` cookie so the
 *   server can render the correct language on first paint.
 * - Falls back to localStorage / navigator language after hydration.
 * - `setLang` persists the choice to both the cookie (SSR) and localStorage.
 */
export function useI18n() {
  const cookie = useCookie<string | null>(KEY, {
    default: () => null,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
    path: "/",
  });

  const lang = useState<Lang>(KEY, () => (isLang(cookie.value) ? cookie.value : "es"));

  // Keep <html lang> aligned with the active language on the client
  // (see note above the module helpers).
  if (import.meta.client) {
    enforceHtmlLang(() => lang.value);
  }

  const t = computed<SiteCopy>(() => translations[lang.value]);
  const htmlLang = computed(() => t.value.htmlLang);
  const docTitle = computed(() => DOC_TITLES[lang.value]);

  function setLang(next: Lang) {
    lang.value = next;
    if (import.meta.client) {
      cookie.value = next;
      syncHtmlLang();
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* localStorage unavailable — cookie still persists the choice */
      }
    }
  }

  /** Mirrors the active language onto `<html lang>` (client only). */
  function syncHtmlLang() {
    enforceHtmlLang(() => lang.value);
    document.documentElement.lang = translations[lang.value].htmlLang;
  }

  /** Applies a stored preference that the cookie didn't know about (after hydration). */
  async function applyStoredPreference() {
    if (import.meta.server) return;
    let next: Lang | null = null;
    if (!cookie.value) {
      try {
        const saved = localStorage.getItem(KEY);
        if (isLang(saved)) next = saved;
      } catch {
        /* noop */
      }
      if (!next && typeof navigator !== "undefined") {
        const nav = navigator.language?.slice(0, 2).toLowerCase();
        if (isLang(nav)) next = nav;
      }
    }
    if (next && next !== lang.value) setLang(next);
    // Reflect whatever the SSR-rendered language is onto <html> after hydration.
    syncHtmlLang();
  }

  return { lang, t, htmlLang, docTitle, setLang, applyStoredPreference };
}
