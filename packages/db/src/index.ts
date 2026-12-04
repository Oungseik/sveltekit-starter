import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

import { relations } from "./schema/relations";

export const connectDb = (dbURL: string) => {
  const client = new Pool({ connectionString: dbURL });
  return drizzle({ client, relations });
};

export type Database = ReturnType<typeof connectDb>;

export * from "drizzle-orm";
export { alias, type PgSelect } from "drizzle-orm/pg-core";
