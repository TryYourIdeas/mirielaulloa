/** Verbose tracing, off unless NUXT_ADD_DEBUG_LOGS=true. */
export function debugLog(scope: string, message: string, data?: Record<string, unknown>) {
  if (process.env.NUXT_ADD_DEBUG_LOGS === 'true') console.debug(`[${scope}] ${message}`, data ?? '')
}

export function errorLog(message: string, detail?: unknown) {
  console.error(message, detail ?? '')
}
