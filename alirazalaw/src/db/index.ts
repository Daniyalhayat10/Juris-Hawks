import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";

// Postgres (Supabase). Set DATABASE_URL in .env.local and in Vercel.
// Use the pooled "Transaction" connection string from Supabase. That mode
// does not support prepared statements, so they are switched off.
const url = process.env.DATABASE_URL;
if (!url) {
  throw new Error("DATABASE_URL is not set. Add it to .env.local (see .env.example).");
}

const globalForDb = globalThis as unknown as { pg?: ReturnType<typeof postgres> };

const client =
  globalForDb.pg ??
  postgres(url, { prepare: false, max: process.env.NODE_ENV === "production" ? 1 : 5 });

if (process.env.NODE_ENV !== "production") globalForDb.pg = client;

export const db = drizzle(client, { schema });
