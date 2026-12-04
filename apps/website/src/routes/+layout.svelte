<script lang="ts">
  import { browser } from "$app/env";
  import { QueryClientProvider, dehydrate } from "@tanstack/svelte-query";
  import { ModeWatcher } from "mode-watcher";
  import { Toaster } from "svelte-sonner";

  import { createDehydratedScript } from "#lib/utils";

  import "#app-styles";
  import type { LayoutProps } from "./$types";

  let { children, data }: LayoutProps = $props();
</script>

<svelte:head>
  {#if !browser}
    {@html createDehydratedScript(dehydrate(data.queryClient))}
  {/if}
</svelte:head>

<QueryClientProvider client={data.queryClient}>
  <ModeWatcher />
  <Toaster richColors />
  {@render children()}
</QueryClientProvider>
