<script lang="ts">
  import type { HtmlSnippetProps } from "@humanspeak/svelte-markdown";

  let { attributes }: HtmlSnippetProps = $props();
</script>

<pre><code>{JSON.stringify(attributes, null, 2)}</code></pre>
