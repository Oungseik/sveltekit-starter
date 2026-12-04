# SvelteKit Starter

A SvelteKit 3 monorepo wired for Cloudflare Workers and PostgreSQL (Neon / Hyperdrive), with oRPC, TanStack Query SSR, Drizzle ORM, Better Auth, Paraglide i18n, and shared shadcn-svelte UI.

## Overview

- **Website Application** (`apps/website`): SvelteKit 3 app with oRPC, TanStack Query SSR hydration, Better Auth, Paraglide i18n, and Tailwind CSS v4
- **Database Package** (`packages/db`): Drizzle ORM (`drizzle-orm/node-postgres`) client, schema, and relations
- **Shared UI Components** (`packages/ui`): Reusable shadcn-svelte / shadcn-svelte-extras components and shared theme CSS (`@repo/ui/css`)
- **Shared Configuration** (`packages/config`): Portable domain constants, enums, and shared types
- **Tooling**: Turborepo, pnpm, Oxlint + `@shadcn/lint`, Oxfmt, Vitest, GitHub Actions CI

## Getting Started

**Prerequisites**: Node.js v24.15+ (24 LTS), pnpm v12.23.0 (pinned in `package.json`), and a PostgreSQL database (e.g., [Neon](https://neon.tech/) or local Postgres).

```bash
# 1. Install dependencies
pnpm install

# 2. Create root .env from .env.example with a generated BETTER_AUTH_SECRET
pnpm run setup

# 3. Set DATABASE_URL in the root .env to your development database, then sync the schema
npm run db:push

# 4. Start the dev server
pnpm dev
```

Use an external migration tool to manage versioned database migrations.

### Common Commands

| Command           | Purpose                                                       |
| ----------------- | ------------------------------------------------------------- |
| `pnpm dev`        | Start development servers                                     |
| `pnpm build`      | Build all workspaces                                          |
| `pnpm preview`    | Preview the built website                                     |
| `pnpm verify`     | Check formatting, lint, types, and tests across the workspace |
| `pnpm check`      | Check TypeScript and Svelte templates in all workspaces       |
| `pnpm lint`       | Report lint issues with Oxlint                                |
| `pnpm format`     | Check source formatting with Oxfmt                            |
| `pnpm lint:fix`   | Apply automatic lint fixes                                    |
| `pnpm format:fix` | Apply source formatting                                       |
| `pnpm test`       | Run Vitest server and client suites                           |
| `npm run db:push` | Sync the development database with the Drizzle schema         |
| `pnpm db:studio`  | Launch Drizzle Studio                                         |

## Project Structure

```text
├── apps/
│   └── website/          # SvelteKit 3 application
├── packages/
│   ├── config/           # Shared domain constants and enums (@repo/config)
│   ├── db/               # Drizzle ORM client, schema, and relations (@repo/db)
│   └── ui/               # Shared Svelte UI components and theme CSS (@repo/ui)
├── scripts/
│   └── setup.mjs         # Bootstraps .env with a generated BETTER_AUTH_SECRET
├── .github/workflows/
│   └── ci.yml            # CI verification pipeline
├── package.json
├── pnpm-workspace.yaml
└── turbo.json
```

## Technologies

- [SvelteKit 3](https://svelte.dev/docs/kit) / [Svelte 5](https://svelte.dev/)
- [TypeScript](https://www.typescriptlang.org/) (TS 6 + TS 7 `--tsgo-experimental-api`)
- [Tailwind CSS v4](https://tailwindcss.com/) + [shadcn-svelte](https://shadcn-svelte.com/) + [shadcn-svelte-extras](https://www.shadcn-svelte-extras.com/) + [Lucide Svelte](https://lucide.dev/)
- [oRPC v2](https://orpc.dev/) + [TanStack Query](https://tanstack.com/query) + [ArkType](https://arktype.io/)
- [Drizzle ORM](https://orm.drizzle.team/) + PostgreSQL (`pg`)
- [Better Auth](https://www.better-auth.com/)
- [@inlang/paraglide-js](https://inlang.com/m/gerre34r/library-inlang-paraglideJs)
- [pnpm](https://pnpm.io/) / [Turborepo](https://turbo.build/repo) / [Oxc](https://oxc.rs/) / [Vite](https://vite.dev/) / [Vitest](https://vitest.dev/)

## Adding UI Components

```bash
# shadcn-svelte (from project root)
pnpm run shadcn <component-name>

# shadcn-svelte-extras (from project root)
pnpm run shadcn-extras <component-name>
```

## Environment Variables

Run `pnpm run setup` to create a root `.env` with a generated `BETTER_AUTH_SECRET`. If `.env` already exists, the command keeps its contents. The website loads the root `.env` via `env.dir` in `apps/website/vite.config.ts`, and Drizzle commands load it through `dotenv-cli`.

Variables are declared in `apps/website/src/env.ts` using SvelteKit 3's [`defineEnvVars`](https://svelte.dev/docs/kit/environment-variables):

- `BETTER_AUTH_SECRET` and `DATABASE_URL` are required **runtime** private values imported from `$app/env/private`. Supply them through your hosting platform (e.g., Cloudflare Workers secrets) without rebuilding.

The oRPC client sends requests individually during `pnpm dev` and batches them in production builds.

## Deployment (Cloudflare Workers + Neon)

`apps/website` defaults to `@sveltejs/adapter-auto`. When deploying to Cloudflare Workers, swap to `@sveltejs/adapter-cloudflare` with `nodejs_compat` enabled, provide `DATABASE_URL` (Neon / Hyperdrive) and `BETTER_AUTH_SECRET` as Worker secrets, and apply migrations to your target database with your external migration tool.

External JSON clients calling `/rpc` should send `Content-Type: application/json`; SvelteKit 3 rejects cross-origin mutating requests that omit a content type.

## License

MIT — see [LICENSE](LICENSE).
