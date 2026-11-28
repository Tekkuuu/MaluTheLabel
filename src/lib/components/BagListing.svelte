<script lang="ts">
  import BagDisplay from "#lib/components/BagDisplay.svelte";
  import type { BagItem } from "#lib/data/bags.js";

  interface Props {
    bags: BagItem[];
  }

  let { bags }: Props = $props();
</script>

<div class="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-2">
  {#each bags as bag (bag.id)}
    <BagDisplay {bag} />
  {/each}
</div>
