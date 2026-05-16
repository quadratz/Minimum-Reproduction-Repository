<script lang="ts">
  import Tip from "$lib/components/Tip.svelte";
  import SvelteMarkdown from "@humanspeak/svelte-markdown";

  const source = `\
<Tip title="foo bar baz">

Hello world.

</Tip>
`;
</script>

<SvelteMarkdown {source} renderers={{ html: { Tip } }} />
