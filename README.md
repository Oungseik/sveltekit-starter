# SvelteKit Starter

SvelteKit 3 and Svelte 5 with PostgreSQL, Drizzle and Better Auth. The app lives in [apps/website](apps/website). Shared UI, database code and types live in [packages](packages).

## Quick start

Use Node.js 24.22+ (24.x) and pnpm 12.23.0 from the repository root.

1. Run `pnpm install --frozen-lockfile`.
2. Copy [.env.example](.env.example) to `.env` if needed. Set `DATABASE_URL` to your **development** PostgreSQL database and generate `BETTER_AUTH_SECRET` with `openssl rand -base64 32`.
3. Run `pnpm db:push` to sync the schema, then `pnpm dev` to start the app.

## Development

- `pnpm verify` checks formatting, lint, types and any available tests.
- `pnpm lint:fix` and `pnpm format:fix` apply automatic fixes.
- `pnpm build` builds all workspaces. `pnpm preview` serves the built app.

<details>
<summary>Language servers for Svelte and TypeScript</summary>

```sh
pnpm exec svelteserver --stdio
node apps/website/node_modules/@typescript/native/bin/tsc --lsp --stdio
```

For trusted projects, set `initializationOptions.runExternalCode` to `true` when starting the native TypeScript server so it can load the Svelte content mapper.

</details>

## CI and Cloudflare Workers

[GitHub Actions](.github/workflows/ci.yml) runs `pnpm verify` and `pnpm build` on pull requests and pushes to `dev` and `main`. Set the repository variable `WORKERS_CI=1` to run the Worker build and dry run in CI. The default build uses `adapter-auto`.

```sh
WORKERS_CI=1 pnpm build
pnpm --filter website exec cf deploy --prebuilt --dry-run
```

The dry run checks the bundle without deploying. Before production, [name the Worker](apps/website/cloudflare.config.ts), set both runtime secrets and scope PostgreSQL connections to each request. The current pool is shared.

[Tech stack](TECH_STACK.md) · [Conventions](AGENTS.md) · [MIT license](LICENSE)
