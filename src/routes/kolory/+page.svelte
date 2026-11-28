<script lang="ts">
	import ColorDisplay from "#lib/components/ColorDisplay.svelte";
	import { colors } from "#lib/data/colors.js";
</script>

<svelte:head>
	<title>Dostępne kolory — Malu</title>
</svelte:head>

<main class="container mx-auto p-4">
	<header
		class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
	>
		<h1 class="text-3xl font-bold tracking-wide text-ink md:text-4xl">
			Dostępne kolory
		</h1>
		<p class="text-ink-body">
			{colors.length} odcieni sznurka dostępnych dla każdego modelu z kolekcji.
		</p>
	</header>

	<section
		aria-label="Paleta dostępnych kolorów"
		class="grid grid-cols-2 gap-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8"
	>
		{#each colors as color (color.id)}
			<ColorDisplay {color} />
		{/each}
	</section>
</main>
