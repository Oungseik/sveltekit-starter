# Database (`@repo/db`)

- Owns the Drizzle/PostgreSQL (`drizzle-orm/node-postgres` + `pg`) connector, `src/schema/`, and `drizzle.config.ts`. App integration belongs in `apps/website`.
- Import `connectDb`, the `Database` type, and Drizzle helpers from `@repo/db`. Import Better Auth tables and the `schema` object from `@repo/db/schema/auth`.
- Keep the auth tables compatible with the website's Better Auth adapter.
- Run `npm run db:push` from the repository root to sync the development database after schema changes. Use an external tool for versioned migrations.
- `with-env` uses `dotenv-cli` to load/expand root `.env` and owns the `dotenv` executable.
- Build JavaScript only (`tsdown --no-dts`): exported source TypeScript supplies types for workspace consumers.
- Run live database commands only when required and a valid root `.env` is available.

Run `pnpm --filter @repo/db check` to typecheck and `pnpm --filter @repo/db build` to build.
