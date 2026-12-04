<script lang="ts">
  import { page } from "$app/state";

  import { m } from "#lib/paraglide/messages";
</script>

<main class="mx-auto flex min-h-screen max-w-xl flex-col items-center justify-center px-6 text-center">
  <p class="text-sm font-medium text-muted-foreground">{page.status}</p>
  <h1 class="mt-2 text-3xl font-semibold tracking-tight">{m.error_heading()}</h1>
  {#if page.error?.message}
    <p class="mt-3 text-sm text-muted-foreground">{page.error.message}</p>
  {/if}
  <a
    href="/"
    class="mt-6 inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
  >
    {m.error_back_home()}
  </a>
</main>
