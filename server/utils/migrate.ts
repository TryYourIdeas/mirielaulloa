import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join } from 'node:path'
import { migrate } from 'drizzle-orm/postgres-js/migrator'
import { db } from '../db/client'

export interface MigrationStorage {
  getKeys(): Promise<string[]> | string[]
  getItem(key: string): Promise<unknown> | unknown
}

// Its own schema: the default "drizzle" one is also used by nuxt-iam-client's session store.
const MIGRATIONS_SCHEMA = 'drizzle_public'

/** The SQL files are bundled as server assets; drizzle needs them back on disk. */
export async function runMigrations(storage: MigrationStorage): Promise<void> {
  const dir = mkdtempSync(join(tmpdir(), 'migrations-'))
  for (const key of await storage.getKeys()) {
    const content = await storage.getItem(key)
    const file = join(dir, key.replace(/:/g, '/'))
    mkdirSync(dirname(file), { recursive: true })
    writeFileSync(file, typeof content === 'string' ? content : JSON.stringify(content))
  }
  await migrate(db, { migrationsFolder: dir, migrationsSchema: MIGRATIONS_SCHEMA })
}
