<script lang="ts">
	import BagListing from "#lib/components/BagListing.svelte";
	import { bags } from "#lib/data/bags.js";
</script>

<svelte:head>
	<title>Kolekcja — Malu</title>
</svelte:head>

<main class="container mx-auto p-4">
	<header
		class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
	>
		<h1 class="text-3xl font-bold tracking-wide text-ink md:text-4xl">
			Kolekcja
		</h1>
		<p class="text-ink-body">
			Każdy model powstaje ręcznie na zamówienie w wybranym kolorze.
		</p>
	</header>

	<BagListing {bags} />
</main>
