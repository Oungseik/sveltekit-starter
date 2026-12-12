import { getRequestEvent } from "$app/server";
import { createRouterClient } from "@orpc/server";

import { os } from "./base";
import { healthCheckHandler } from "./handlers/health/health-check";
import { validationErrorInterceptor } from "./interceptors";

export const router = os.router({
  health: { check: healthCheckHandler },
});

/** Only for server-side calls; resolves per-request session context on every invocation. */
export const client = createRouterClient(router, {
  context: () => ({
    session: getRequestEvent().locals.session ?? null,
  }),
  interceptors: [validationErrorInterceptor],
});

export type Router = typeof router;
// Keep an empty router strict when a new app removes the example procedure.
export type AppRouterClient = keyof Router extends never ? Record<string, never> : typeof client;
