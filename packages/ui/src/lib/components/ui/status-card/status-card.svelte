<script lang="ts">
  interface Props {
    label: string;
    value: string;
    detail?: string;
  }

  let { label, value, detail }: Props = $props();
</script>

<section
  aria-label={label}
  class="border-border bg-card text-card-foreground rounded-lg border p-5 shadow-xs"
>
  <p class="text-muted-foreground text-xs font-medium tracking-wide uppercase">{label}</p>
  <p class="mt-2 text-base font-medium">{value}</p>
  {#if detail}
    <p class="text-muted-foreground mt-1 text-sm">{detail}</p>
  {/if}
</section>
