/** Asks before the page is left, by navigation or by closing the tab, while there is unsaved text. */
export function useUnsavedGuard(unsaved: () => boolean) {
  const confirmLeave = () => !unsaved() || window.confirm('Tienes cambios sin guardar. ¿Salir de la página?')
  onBeforeRouteLeave(() => confirmLeave())
  // Going from the new-article page to another article reuses the route record.
  onBeforeRouteUpdate((to, from) => to.path === from.path || confirmLeave())

  const beforeUnload = (event: BeforeUnloadEvent) => {
    if (unsaved()) event.preventDefault()
  }
  onMounted(() => window.addEventListener('beforeunload', beforeUnload))
  onBeforeUnmount(() => window.removeEventListener('beforeunload', beforeUnload))
}
