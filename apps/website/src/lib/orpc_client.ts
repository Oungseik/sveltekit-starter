import { dev } from "$app/env";
import { createORPCClient } from "@orpc/client";
import { RPCLink } from "@orpc/client/fetch";
import { BatchLinkPlugin } from "@orpc/client/plugins";
import { createTanstackQueryUtils } from "@orpc/tanstack-query";

import type { AppRouterClient } from "#lib/server/orpc/router";

const link = new RPCLink({
  url: "/rpc",
  plugins: [
    new BatchLinkPlugin({
      groups: [{ condition: () => !dev, context: {} }],
    }),
  ],
});

const client = globalThis.$client ?? createORPCClient<AppRouterClient>(link);
export const orpc = createTanstackQueryUtils(client);
