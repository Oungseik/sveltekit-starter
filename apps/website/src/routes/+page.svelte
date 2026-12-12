<script lang="ts">
  import { createQuery } from "@tanstack/svelte-query";
  import { toggleMode } from "mode-watcher";
  import { toast } from "svelte-sonner";

  import StatusCard from "#lib/components/status-card";
  import { orpc } from "#lib/orpc_client";
  import { m } from "#lib/paraglide/messages";

  import type { PageProps } from "./$types";

  let { data }: PageProps = $props();

  const healthQuery = createQuery(() => orpc.health.check.queryOptions());

  const apiStatus = $derived(
    healthQuery.isError
      ? m.api_status_error()
      : (healthQuery.data?.message ?? m.api_status_loading()),
  );

  const sessionStatus = $derived(
    data.session ? m.session_signed_in({ email: data.session.user.email }) : m.session_guest(),
  );
</script>

<main class="mx-auto flex min-h-screen max-w-3xl flex-col justify-center gap-8 px-6 py-16">
  <header class="space-y-3">
    <h1 class="text-3xl font-semibold tracking-tight">{m.starter_title()}</h1>
    <p class="text-muted-foreground text-base">{m.starter_subtitle()}</p>
  </header>

  <div class="grid gap-4 sm:grid-cols-2">
    <StatusCard label={m.api_status_label()} value={apiStatus} />
    <StatusCard label={m.session_label()} value={sessionStatus} />
  </div>

  <div class="flex flex-wrap gap-3">
    <button
      type="button"
      onclick={toggleMode}
      class="bg-primary text-primary-foreground rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
    >
      {m.toggle_theme()}
    </button>
    <button
      type="button"
      onclick={() => toast.success(m.toast_message())}
      class="border-border bg-secondary text-secondary-foreground rounded-md border px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
    >
      {m.test_toast()}
    </button>
  </div>
</main>
