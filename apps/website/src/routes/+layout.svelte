<script lang="ts">
  import { browser } from "$app/env";
  import { QueryClientProvider, dehydrate } from "@tanstack/svelte-query";
  import { ModeWatcher } from "mode-watcher";
  import { Toaster } from "svelte-sonner";

  import { createDehydratedScript } from "#lib/utils";
  import "#app-styles";

  import type { LayoutProps } from "./$types";

  let { children, data }: LayoutProps = $props();
  const grab = import.meta.env.DEV && browser ? import("svelte-grab") : undefined;
</script>

<svelte:head>
  {#if !browser}
    {@html createDehydratedScript(dehydrate(data.queryClient))}
  {/if}
</svelte:head>

<ModeWatcher />
<Toaster richColors />
{#key data.queryClient}
  <QueryClientProvider client={data.queryClient}>
    {@render children()}
  </QueryClientProvider>
{/key}

{#if grab}
  {#await grab then { SvelteGrab }}
    <SvelteGrab />
  {/await}
{/if}
