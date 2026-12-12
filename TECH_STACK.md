# Starter technology guide

| Area                       | Tools and responsibilities                                                                                                                                                                                                 |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Website                    | [Svelte 5](https://svelte.dev/) and [SvelteKit 3](https://svelte.dev/docs/kit) handle components, routing and server rendering.                                                                                            |
| Shared UI                  | [Tailwind CSS v4](https://tailwindcss.com/), [shadcn-svelte](https://shadcn-svelte.com/), [shadcn-svelte-extras](https://www.shadcn-svelte-extras.com/) and [Lucide](https://lucide.dev/) support the shared UI workspace. |
| Data                       | [oRPC v2](https://orpc.dev/) provides type-safe RPC, [ArkType](https://arktype.io/) validates inputs and [TanStack Query](https://tanstack.com/query) handles caching and SSR hydration.                                   |
| Storage and authentication | [Drizzle ORM](https://orm.drizzle.team/) connects to PostgreSQL through pg. [Better Auth](https://www.better-auth.com/) uses the shared Drizzle schema.                                                                    |
| Translation                | [Paraglide](https://inlang.com/m/gerre34r/library-inlang-paraglideJs) generates typed message modules from inlang sources.                                                                                                 |
| Type checking              | [TypeScript](https://www.typescriptlang.org/) 6 supports the Svelte language server. Native TypeScript 7.1 RC checks Svelte through the content mapper. The plain TypeScript workspaces use TS 7 and tsdown.               |
| Development                | [pnpm](https://pnpm.io/) manages dependencies, [Turbo](https://turbo.build/repo) schedules tasks, [Vite](https://vite.dev/) builds the app and Svelte Grab locates components during development.                          |
| Quality                    | [Oxc](https://oxc.rs/) provides Oxfmt and type-aware Oxlint. Svelte Check validates templates. [Vitest](https://vitest.dev/) runs Node and jsdom tests.                                                                    |
| Delivery                   | GitHub Actions verifies and builds each PR. SvelteKit defaults to adapter-auto with an optional Cloudflare Workers build.                                                                                                  |

See the [setup guide](README.md) for language server commands, verification and optional release settings.
