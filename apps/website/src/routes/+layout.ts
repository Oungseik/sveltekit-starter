import { browser } from "$app/env";
import { RPCJsonSerializer } from "@orpc/client";
import { QueryClient, hydrate } from "@tanstack/svelte-query";

import type { LayoutLoadEvent } from "./$types";

const serializer = new RPCJsonSerializer();

export function load({ data }: Pick<LayoutLoadEvent, "data">) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 60 * 1000,
        enabled: browser,
      },
      dehydrate: {
        serializeData(value) {
          return serializer.serializeJson(value);
        },
      },
      hydrate: {
        deserializeData(value) {
          return serializer.deserializeJson(value);
        },
      },
    },
  });

  if (browser && window.dehydrated) {
    hydrate(queryClient, window.dehydrated);
    delete window.dehydrated;
  }

  return {
    ...data,
    queryClient,
  };
}
