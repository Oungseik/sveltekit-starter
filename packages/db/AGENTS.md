# Database (`@repo/db`)

- Owns the Drizzle/PostgreSQL (`drizzle-orm/node-postgres` + `pg`) connector, `src/schema/`, `migrations/`, and `drizzle.config.ts`. App integration belongs in `apps/website`.
- Public API: `connectDb(dbURL)` and schema exports through `src/index.ts`.
- Pair schema changes with new migrations; never rewrite applied migrations. Keep Better Auth tables compatible with `apps/website/src/lib/auth.ts`.
- `with-env` uses `dotenv-cli` to load/expand root `.env` and owns the `dotenv` executable.
- Build JavaScript only (`tsdown --no-dts`): exported source TypeScript supplies types for workspace consumers.
- Run live `db:push`, `db:migrate`, or `db:studio` only when required and env is available.

Checks: `pnpm --filter @repo/db check` (also `check-types`, `build`). Schema tools: `pnpm db:generate`, `pnpm db:migrate`, `pnpm db:push`, `pnpm db:studio`.
