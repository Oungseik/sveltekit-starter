<script lang="ts">
  interface Props {
    label: string;
    value: string;
    detail?: string;
  }

  let { label, value, detail }: Props = $props();
</script>

<section class="rounded-lg border border-border bg-card p-5 text-card-foreground shadow-xs">
  <p class="text-xs font-medium tracking-wide text-muted-foreground uppercase">{label}</p>
  <p class="mt-2 text-base font-medium">{value}</p>
  {#if detail}
    <p class="mt-1 text-sm text-muted-foreground">{detail}</p>
  {/if}
</section>
