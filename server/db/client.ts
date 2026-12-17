import { drizzle } from 'drizzle-orm/postgres-js'
import postgres from 'postgres'

// postgres() does not connect until the first query, so importing this is safe without a database.
export const db = drizzle(postgres(process.env.DATABASE_URL || '', { connect_timeout: 5 }))
