/**
 * Client-only: mark <html> with .js so the CSS can keep the scroll-reveal
 * content visible for crawlers / no-JS visitors while enabling the
 * `.reveal` hide-and-animate behaviour only when JavaScript is available.
 */
export default defineNuxtPlugin(() => {
  if (import.meta.client) {
    document.documentElement.classList.add("js");
  }
});
