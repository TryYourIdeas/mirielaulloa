const DATABASE_PREFIXES = ['/admin', '/api/admin', '/api/articles']

/** Only these paths touch Postgres; the rest of the site must keep working without it. */
export function needsDatabase(path: string): boolean {
  const pathname = path.split(/[?#]/)[0]!
  return DATABASE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}
