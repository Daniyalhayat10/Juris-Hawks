import { drizzle } from "drizzle-orm/better-sqlite3";
import Database from "better-sqlite3";
import path from "path";
import * as schema from "./schema";

// Local SQLite file for development. To go live on Supabase/Postgres later,
// swap this file's contents for `drizzle-orm/postgres-js` + a `postgres()`
// client pointed at your DATABASE_URL — the schema.ts models translate
// directly (sqliteTable -> pgTable) and every query call site is unchanged.
const sqlite = new Database(path.join(process.cwd(), "sqlite.db"));
sqlite.pragma("journal_mode = WAL");
sqlite.pragma("foreign_keys = ON");

export const db = drizzle(sqlite, { schema });
