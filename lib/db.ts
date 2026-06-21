import { neon } from "@neondatabase/serverless"

// Resolve a Neon/Postgres connection string from common env var names.
const connectionString =
  process.env.DATABASE_URL ||
  process.env.POSTGRES_URL ||
  process.env.NEON_DATABASE_URL ||
  ""

export const isDbConfigured = Boolean(connectionString)

// Lazily create the client only when a connection string exists so the app
// runs fine before the Neon integration is connected.
export const sql = isDbConfigured ? neon(connectionString) : null

let schemaReady = false

/**
 * Ensures the tables we need exist. Safe to call on every request; it only
 * runs the DDL once per server instance.
 */
export async function ensureSchema() {
  if (!sql || schemaReady) return

  await sql`
    CREATE TABLE IF NOT EXISTS appointments (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      mobile TEXT NOT NULL,
      age TEXT,
      gender TEXT,
      condition TEXT,
      preferred_date TEXT,
      preferred_time TEXT,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `

  await sql`
    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      name TEXT NOT NULL,
      email TEXT,
      phone TEXT,
      message TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `

  schemaReady = true
}
