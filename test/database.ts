import postgres from 'postgres'

const SERVER_URL = process.env.TEST_DATABASE_SERVER_URL || 'postgres://postgres:postgres@localhost:5435'
const TEST_DB = 'mirielaulloa_test'
export const TEST_DATABASE_URL = `${SERVER_URL}/${TEST_DB}`

/** Creates the test database if needed and empties it. */
export async function resetDatabase() {
  const server = postgres(`${SERVER_URL}/postgres`, { max: 1 })
  const found = await server`select 1 from pg_database where datname = ${TEST_DB}`
  if (!found.length) await server.unsafe(`create database ${TEST_DB}`)
  await server.end()

  const sql = postgres(TEST_DATABASE_URL, { max: 1, onnotice: () => {} })
  const tables = await sql<{ tablename: string }[]>`select tablename from pg_tables where schemaname = 'public'`
  for (const { tablename } of tables) await sql.unsafe(`truncate table "${tablename}" cascade`)
  await sql.end()
}
