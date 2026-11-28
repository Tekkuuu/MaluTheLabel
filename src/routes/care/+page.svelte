<script lang="ts">
	const careSections = [
		{
			title: "Pranie",
			content:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
		},
		{
			title: "Suszenie",
			content:
				"Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
		},
		{
			title: "Przechowywanie",
			content:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio. Praesent libero. Sed cursus ante dapibus diam. Sed nisi. Nulla quis sem at nibh elementum imperdiet.",
		},
		{
			title: "Codzienna pielęgnacja",
			content:
				"Duis sagittis ipsum. Praesent mauris. Fusce nec tellus sed augue semper porta. Mauris massa. Vestibulum lacinia arcu eget nulla. Class aptent taciti sociosqu ad litora torquent per conubia nostra.",
		},
	] as const;
</script>

<svelte:head>
	<title>Jak dbać o torebki — Malu</title>
</svelte:head>

<main class="container mx-auto p-4">
	<header
		class="mb-4 flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
	>
		<h1 class="text-3xl font-bold tracking-wide text-ink md:text-4xl">
			Jak dbać o torebki
		</h1>
		<p class="text-onyx">
			Krótki poradnik pielęgnacji, prania i przechowywania.
		</p>
	</header>

	<section class="grid grid-cols-1 gap-2 md:grid-cols-2">
		{#each careSections as item (item.title)}
			<article class="surface-elevated space-y-1 rounded-container p-3">
				<h2 class="text-xl font-bold tracking-wide text-ink">
					{item.title}
				</h2>
				<p class="text-sm leading-relaxed text-onyx">
					{item.content}
				</p>
			</article>
		{/each}
	</section>
</main>
