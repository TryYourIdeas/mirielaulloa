/** The Spanish sentence to show in the admin for a failed request. */
export function errorMessage(error: unknown, fallback: string): string {
  const { statusCode, data } = (error ?? {}) as { statusCode?: number, data?: { data?: { message?: string } } }
  if (statusCode === 401) return 'Tu sesión expiró. Inicia sesión en otra pestaña y guarda de nuevo.'
  // A proxy can refuse a large upload before it reaches the app, with no JSON body.
  if (statusCode === 413) return data?.data?.message ?? 'La imagen supera los 5 MB'
  return data?.data?.message ?? fallback
}
