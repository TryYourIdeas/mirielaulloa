/** h3 strips non-ASCII characters from statusMessage, so Spanish messages travel in `data`. */
export function httpError(statusCode: number, message: string, data: Record<string, unknown> = {}) {
  return createError({ statusCode, data: { ...data, message } })
}
