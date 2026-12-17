const SESSION_PREFIXES = ['/admin', '/api/admin']
const DATABASE_PREFIXES = [...SESSION_PREFIXES, '/api/articles']

function matches(path: string, prefixes: string[]): boolean {
  const pathname = path.split(/[?#]/)[0]!
  return prefixes.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))
}

/** Only these paths touch Postgres; the rest of the site must keep working without it. */
export const needsDatabase = (path: string): boolean => matches(path, DATABASE_PREFIXES)

/** The paths that read sign-in sessions; public article pages do not. */
export const needsSessions = (path: string): boolean => matches(path, SESSION_PREFIXES)
