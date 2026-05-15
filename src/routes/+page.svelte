<script lang="ts">
  import type { PageProps } from "./$types.d.ts";
  import { ComarkRenderer } from "@comark/svelte";
  import Card from "$lib/components/Card.svelte";

  const { data }: PageProps = $props();
</script>

<ComarkRenderer tree={data.tree} components={{ card: Card }} />
