<script lang="ts">
  import Signet from "#lib/assets/signet.svg?raw";
  import type { BagItem } from "#lib/data/bags.js";

  interface Props {
    bag: BagItem;
  }

  let { bag }: Props = $props();
</script>

<article class="surface-elevated flex flex-col overflow-hidden rounded-container">
  {#if bag.image && !bag.comingSoon}
    <div
      class="aspect-2/3 w-full overflow-hidden bg-stone-brown text-soft-linen rounded-t-container"
    >
      <img
        src={bag.image}
        alt={`Torebka ${bag.name}`}
        width="512"
        height="768"
        loading="lazy"
        class="h-full w-full object-cover"
      />
    </div>
  {:else}
    <div
      class="flex aspect-2/3 w-full flex-col items-center justify-center gap-2 border-b border-soft-linen/30 px-2 text-center"
    >
      <span
        class="brand-signet block size-20 text-signet-alt [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
        aria-hidden="true"
      >
        {@html Signet}
      </span>
      <span class="tracking-[0.2em] uppercase text-ink-muted">Wkrótce</span>
    </div>
  {/if}

  <div class="flex flex-1 flex-col justify-between gap-2 px-4 py-2">
    <div>
      <h2 class="text-xl font-bold tracking-wide text-ink">
        {bag.name}
      </h2>
      <p class="text-sm text-justify leading-relaxed text-onyx">
        {bag.description}
      </p>
    </div>

    {#if bag.info?.length}
      <dl
        class="border-t border-stone-brown pt-2 text-sm tracking-wider text-onyx"
      >
        {#each bag.info as item (item.property)}
          <div class="flex justify-between gap-2">
            <dt>{item.property}</dt>
            <dd class="font-bold">{item.value}</dd>
          </div>
        {/each}
      </dl>
    {/if}
  </div>
</article>
