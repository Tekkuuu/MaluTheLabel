<script lang="ts">
	import Signet from "#lib/assets/signet.svg?raw";

	const sections = [
		{
			title: "Kolekcja",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Odkryj ręcznie plecione modele torebek tworzone na zamówienie.",
			cta: "Zobacz kolekcję",
			href: "/collection",
		},
		{
			title: "Dostępne kolory",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Wybierz idealny odcień sznurka spośród pełnej palety barw.",
			cta: "Zobacz kolory",
			href: "/colors",
		},
		{
			title: "Sklep",
			description:
				"Lorem ipsum dolor sit amet, consectetur adipiscing elit. Zamów gotowe modele lub skonfiguruj własną torebkę.",
			cta: "Przejdź do sklepu",
			href: "/shop",
		},
	] as const;
</script>

<svelte:head>
	<title>Malu the Label</title>
</svelte:head>

<main class="container mx-auto space-y-4 p-4">
	<!-- O nas -->
	<section class="space-y-2 flex-col">
		<h1 class="text-3xl font-bold tracking-wide text-ink md:text-4xl">
			O nas
		</h1>
    <div class="bg-khaki-beige p-2 flex flex-col gap-2 rounded-container">
      <p class="leading-relaxed text-onyx">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo consequat.
      </p>
      <p class="leading-relaxed text-onyx">
        Duis aute irure dolor in reprehenderit in voluptate velit esse cillum
        dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
        proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
      </p>
    </div>
	</section>

	<!-- Zakładki / przejścia do podstron w formie card-ów -->
	<section
		aria-label="Sekcje strony"
		class="grid grid-cols-1 gap-2 md:grid-cols-3"
	>
		{#each sections as section (section.href)}
			<article class="surface-elevated flex flex-col overflow-hidden rounded-container">
				<!-- Placeholder zdjęcia -->
				<div
					class="flex aspect-4/3 w-full items-center justify-center border-b border-soft-linen/30 bg-stone-brown/10"
				>
					<span
						class="brand-signet block size-14 text-signet-alt opacity-80 [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
						aria-hidden="true"
					>
						{@html Signet}
					</span>
				</div>

				<!-- Opis destynacji + Guzik -->
				<div class="flex flex-1 flex-col justify-between gap-2 p-3">
					<div class="space-y-1">
						<h2 class="text-xl font-bold tracking-wide text-ink">
							{section.title}
						</h2>
						<p class="text-sm leading-relaxed text-onyx">
							{section.description}
						</p>
					</div>

					<div>
						<a
							href={section.href}
							class="hover:bg-surface-accent bg-khaki-beige inline-block rounded-base px-2 py-1 text-xs tracking-[0.16em] uppercase transition-color duration-150 border border-stone-brown hover:border-accent"
						>
							{section.cta}
						</a>
					</div>
				</div>
			</article>
		{/each}
	</section>
</main>
