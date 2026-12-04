# Website (SvelteKit)

- Owns `src/`, `static/`, `i18n/`, `project.inlang/`, and app-local configs; shared UI/database/config live in `packages/`.
- Use extensionless `#lib/*` imports for local modules and `#app-styles` for the app stylesheet. Consume shared UI through `@repo/ui`.
- Follow SvelteKit route conventions. Keep server-only code in `src/lib/server/`; database access goes through `src/lib/server/db.ts` → `@repo/db`.
- oRPC router: `src/lib/server/orpc/router.ts`; base/auth middleware: `src/lib/server/orpc/base.ts`; shared error normalization: `src/lib/server/orpc/interceptors.ts`; endpoint: `src/routes/rpc/[...rest]/+server.ts`.
- Better Auth: server instance in `src/lib/server/auth.ts`, browser client in `src/lib/auth_client.ts`, mounted via `svelteKitHandler` in `src/hooks.server.ts`; locals/session types in `src/app.d.ts`.
- Paraglide output in `src/lib/paraglide/` is generated; edit `project.inlang/` and `i18n/` instead.
- App styles/theme overrides: `src/app.css` (imports `@repo/ui/css`); reusable component styling: `packages/ui`.
- `vite.config.ts` loads env from the repository root; root owns `.env.example`.
- `src/env.ts` declares variables for `$app/env/private` and `$app/env/public`; only explicitly public values reach the browser.

Checks: `pnpm --filter website check` (also `test`, `build`, `lint`).
