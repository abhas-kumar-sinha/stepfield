import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "./schema/index";

const { Pool } = pg;

export interface CreateDbOptions {
  connectionString: string;
  maxConnections?: number;
  idleTimeoutMillis?: number;
  connectionTimeoutMillis?: number;
  ssl?: pg.PoolConfig["ssl"];
}

export function createDb(options: CreateDbOptions | string) {
  const opts: CreateDbOptions =
    typeof options === "string" ? { connectionString: options } : options;

  const pool = new Pool({
    connectionString: opts.connectionString,
    max: opts.maxConnections ?? 10,
    idleTimeoutMillis: opts.idleTimeoutMillis ?? 30_000,
    connectionTimeoutMillis: opts.connectionTimeoutMillis ?? 5_000,
    ssl: opts.ssl,
  });

  const db = drizzle(pool, { schema });

  return {
    db,
    pool,
    async ping() {
      await pool.query("SELECT 1");
    },
    async close() {
      await pool.end();
    },
  };
}

export type StepfieldDbBundle = ReturnType<typeof createDb>;
export type StepfieldDb = StepfieldDbBundle["db"];
