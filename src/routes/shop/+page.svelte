<script lang="ts">
	import Check from "@lucide/svelte/icons/check";
	import Signet from "#lib/assets/signet.svg?raw";
	import { bags, formatPrice, type BagItem } from "#lib/data/bags.js";
	import { colors, type ColorSwatch } from "#lib/data/colors.js";
	import { cart } from "#lib/stores/cart.svelte.js";

	let selectedBag = $state<BagItem>(bags.find((b) => b.image) ?? bags[0]);
	let colorMode = $state<1 | 2>(1);
	let primaryColor = $state<ColorSwatch | null>(null);
	let secondaryColor = $state<ColorSwatch | null>(null);
	let activeSlot = $state<0 | 1>(0);
	let lastAdded = $state<string | null>(null);

	const chosenColors = $derived<ColorSwatch[]>(
		colorMode === 1
			? primaryColor
				? [primaryColor]
				: []
			: [primaryColor, secondaryColor].filter((c): c is ColorSwatch => c !== null),
	);

	const canAddToCart = $derived(
		colorMode === 1
			? primaryColor !== null
			: primaryColor !== null && secondaryColor !== null,
	);

	function setColorMode(mode: 1 | 2) {
		colorMode = mode;
		if (mode === 1) {
			secondaryColor = null;
			activeSlot = 0;
		} else {
			activeSlot = primaryColor ? 1 : 0;
		}
	}

	function pickColor(color: ColorSwatch) {
		if (colorMode === 1) {
			primaryColor = color;
			return;
		}

		if (activeSlot === 0) {
			primaryColor = color;
			if (!secondaryColor) activeSlot = 1;
		} else {
			secondaryColor = color;
		}
	}

	function slotBadge(color: ColorSwatch): string | null {
		if (colorMode === 1) {
			return primaryColor?.id === color.id ? "✓" : null;
		}
		if (primaryColor?.id === color.id && secondaryColor?.id === color.id) {
			return "1·2";
		}
		if (primaryColor?.id === color.id) return "1";
		if (secondaryColor?.id === color.id) return "2";
		return null;
	}

	function addToCart() {
		if (!canAddToCart) return;
		cart.addItem(selectedBag, chosenColors);
		lastAdded = selectedBag.name;
	}
</script>

<svelte:head>
	<title>Sklep — Malu</title>
</svelte:head>

<main class="container mx-auto space-y-4 p-4 pb-20 lg:pb-4">
	<header
		class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
	>
		<h1 class="text-3xl font-bold tracking-wide text-ink md:text-4xl">
			Konfigurator
		</h1>
		<p class="text-onyx">
			Wybierz model torebki oraz 1 lub 2 kolory sznurka.
		</p>
	</header>

	{#if lastAdded}
		<div
			class="surface-elevated flex flex-wrap items-center justify-between gap-2 rounded-container px-4 py-2 text-sm text-onyx"
		>
			<span>Dodano <strong>{lastAdded}</strong> do koszyka.</span>
			<a
				href="/cart"
				class="surface-accent inline-block rounded-base px-3 py-1 text-xs font-bold tracking-[0.14em] uppercase transition-opacity hover:opacity-90"
			>
				Koszyk ({cart.totalItems})
			</a>
		</div>
	{/if}

	<div class="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch">
		<!-- Desktop left column: live preview -->
		<aside
			class="surface-elevated hidden flex-col overflow-hidden rounded-container lg:col-span-5 lg:flex"
		>
			{#if selectedBag.image}
				<div
					class="aspect-4/5 max-h-[50vh] w-full overflow-hidden bg-stone-brown"
				>
					<img
						src={selectedBag.image}
						alt={`Torebka ${selectedBag.name}`}
						width="512"
						height="768"
						class="h-full w-full object-cover"
					/>
				</div>
			{:else}
				<div
					class="flex aspect-4/5 max-h-[50vh] w-full flex-col items-center justify-center gap-2 border-b border-soft-linen/30 px-4 text-center"
				>
					<span
						class="brand-signet block size-20 text-signet-alt [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
						aria-hidden="true"
					>
						{@html Signet}
					</span>
					<span class="text-xs tracking-[0.2em] uppercase text-ink-muted">
						Zdjęcie wkrótce
					</span>
				</div>
			{/if}

			<div class="space-y-3 p-4">
				<div class="flex items-baseline justify-between gap-2">
					<h2 class="text-2xl font-bold tracking-wide text-ink">
						{selectedBag.name}
					</h2>
					<span class="text-xl font-bold whitespace-nowrap text-onyx">
						{formatPrice(selectedBag.price)}
					</span>
				</div>

				<p class="text-sm leading-relaxed text-onyx">
					{selectedBag.description}
				</p>

				<!-- Selected colors moodboard -->
				<div class="flex items-center gap-2 border-t border-stone-brown/30 pt-3">
					<div class="flex flex-1 items-center gap-2">
						{#if primaryColor}
							<div
								class="flex items-center gap-1.5 rounded-base bg-soft-linen px-2 py-1 text-xs font-bold text-onyx"
							>
								<img
									src={primaryColor.src}
									alt={`Kolor #${primaryColor.code}`}
									width="20"
									height="24"
									class="h-5 w-4 rounded-xs object-cover"
								/>
								<span>
									{colorMode === 2 ? `1: #${primaryColor.code}` : `#${primaryColor.code}`}
								</span>
							</div>
						{:else}
							<span class="text-xs text-onyx">Wybierz kolor główny</span>
						{/if}

						{#if colorMode === 2}
							{#if secondaryColor}
								<div
									class="flex items-center gap-1.5 rounded-base bg-soft-linen px-2 py-1 text-xs font-bold text-onyx"
								>
									<img
										src={secondaryColor.src}
										alt={`Kolor #${secondaryColor.code}`}
										width="20"
										height="24"
										class="h-5 w-4 rounded-xs object-cover"
									/>
									<span>2: #{secondaryColor.code}</span>
								</div>
							{:else if primaryColor}
								<span class="text-xs text-onyx">+ wybierz 2. kolor</span>
							{/if}
						{/if}
					</div>
				</div>

				<button
					type="button"
					disabled={!canAddToCart}
					onclick={addToCart}
					class="surface-accent w-full cursor-pointer rounded-base px-4 py-2.5 text-xs font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
				>
					Dodaj do koszyka — {formatPrice(selectedBag.price)}
				</button>
			</div>
		</aside>

		<!-- Right column (and full width on mobile) -->
		<div class="flex min-h-0 flex-col gap-4 lg:col-span-7">
			<!-- Mobile compact preview bar -->
			<section
				class="surface-elevated flex items-center gap-3 rounded-container p-3 lg:hidden"
			>
				{#if selectedBag.image}
					<img
						src={selectedBag.image}
						alt={`Torebka ${selectedBag.name}`}
						width="64"
						height="96"
						class="aspect-2/3 w-16 shrink-0 rounded-inner object-cover"
					/>
				{:else}
					<div
						class="flex aspect-2/3 w-16 shrink-0 items-center justify-center rounded-inner bg-stone-brown/10"
					>
						<span
							class="brand-signet block size-8 text-signet-alt [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
							aria-hidden="true"
						>
							{@html Signet}
						</span>
					</div>
				{/if}

				<div class="min-w-0 flex-1 space-y-1">
					<div class="flex items-baseline justify-between gap-2">
						<h2 class="text-lg font-bold text-ink">{selectedBag.name}</h2>
						<span class="font-bold whitespace-nowrap text-onyx">
							{formatPrice(selectedBag.price)}
						</span>
					</div>
					<div class="flex flex-wrap items-center gap-1.5 text-xs text-onyx">
						{#if chosenColors.length > 0}
							{#each chosenColors as color, idx (color.id + idx)}
								<span
									class="inline-flex items-center gap-1 rounded-base bg-soft-linen px-1.5 py-0.5 font-bold"
								>
									<img
										src={color.src}
										alt={`Kolor #${color.code}`}
										width="16"
										height="19"
										class="h-4 w-3.5 rounded-xs object-cover"
									/>
									#{color.code}
								</span>
							{/each}
						{:else}
							<span>Wybierz kolory poniżej</span>
						{/if}
					</div>
				</div>
			</section>

			<!-- Step 1: Model selector -->
			<section class="surface-elevated space-y-2 rounded-container p-3">
				<h2 class="text-lg font-bold tracking-wide text-ink">
					1. Model torebki
				</h2>

				<div class="grid grid-cols-2 gap-2">
					{#each bags as bag (bag.id)}
						{@const active = selectedBag.id === bag.id}
						<button
							type="button"
							onclick={() => (selectedBag = bag)}
							aria-pressed={active}
							class={[
								"flex cursor-pointer items-baseline justify-between gap-2 rounded-inner border p-3 text-left transition-colors",
								active
									? "border-accent bg-soft-linen"
									: "border-stone-brown/30 bg-soft-linen/60 hover:bg-soft-linen",
							]}
						>
							<span class="font-bold text-ink">{bag.name}</span>
							<span class="text-sm font-bold whitespace-nowrap text-onyx">
								{formatPrice(bag.price)}
							</span>
						</button>
					{/each}
				</div>
			</section>

			<!-- Step 2: Color selector -->
			<section
				class="surface-elevated flex min-h-0 flex-1 flex-col gap-3 rounded-container p-3"
			>
				<div class="flex flex-wrap items-center justify-between gap-2">
					<h2 class="text-lg font-bold tracking-wide text-ink">
						2. Kolor sznurka
					</h2>

					<!-- 1 color vs 2 colors segmented switch -->
					<div
						class="inline-flex rounded-base border border-stone-brown/30 bg-soft-linen/60 p-0.5 text-xs font-bold"
					>
						<button
							type="button"
							onclick={() => setColorMode(1)}
							class={[
								"cursor-pointer rounded-base px-2.5 py-1 transition-colors",
								colorMode === 1
									? "surface-accent"
									: "text-onyx hover:bg-soft-linen",
							]}
						>
							1 kolor
						</button>
						<button
							type="button"
							onclick={() => setColorMode(2)}
							class={[
								"cursor-pointer rounded-base px-2.5 py-1 transition-colors",
								colorMode === 2
									? "surface-accent"
									: "text-onyx hover:bg-soft-linen",
							]}
						>
							2 kolory
						</button>
					</div>
				</div>

				{#if colorMode === 2}
					<div class="grid grid-cols-2 gap-2">
						<button
							type="button"
							onclick={() => (activeSlot = 0)}
							class={[
								"flex cursor-pointer items-center justify-between gap-2 rounded-inner border px-3 py-2 text-left text-xs transition-colors",
								activeSlot === 0
									? "border-accent bg-soft-linen"
									: "border-stone-brown/30 bg-soft-linen/60 hover:bg-soft-linen",
							]}
						>
							<span class="font-bold text-onyx">1. Kolor główny</span>
							{#if primaryColor}
								<span class="inline-flex items-center gap-1 font-bold text-onyx">
									<img
										src={primaryColor.src}
										alt=""
										class="h-4 w-3.5 rounded-xs object-cover"
									/>
									#{primaryColor.code}
								</span>
							{:else}
								<span class="text-onyx">Wybierz</span>
							{/if}
						</button>

						<button
							type="button"
							onclick={() => (activeSlot = 1)}
							class={[
								"flex cursor-pointer items-center justify-between gap-2 rounded-inner border px-3 py-2 text-left text-xs transition-colors",
								activeSlot === 1
									? "border-accent bg-soft-linen"
									: "border-stone-brown/30 bg-soft-linen/60 hover:bg-soft-linen",
							]}
						>
							<span class="font-bold text-onyx">2. Kolor dodatkowy</span>
							{#if secondaryColor}
								<span class="inline-flex items-center gap-1 font-bold text-onyx">
									<img
										src={secondaryColor.src}
										alt=""
										class="h-4 w-3.5 rounded-xs object-cover"
									/>
									#{secondaryColor.code}
								</span>
							{:else}
								<span class="text-onyx">Wybierz</span>
							{/if}
						</button>
					</div>
				{/if}

				<div class="relative min-h-0 flex-1">
					<div
						class="grid max-h-80 auto-rows-max content-start grid-cols-4 gap-1.5 overflow-y-auto rounded-inner bg-soft-linen p-2 sm:grid-cols-6 md:grid-cols-8 lg:absolute lg:inset-0 lg:max-h-none"
					>
						{#each colors as color (color.id)}
							{@const badge = slotBadge(color)}
							<button
								type="button"
								onclick={() => pickColor(color)}
								aria-pressed={badge !== null}
								aria-label={`Kolor #${color.code}`}
								class={[
									"relative cursor-pointer overflow-hidden rounded-base bg-soft-linen transition-all",
									badge
										? "ring-2 ring-accent ring-offset-1 ring-offset-soft-linen"
										: "hover:ring-1 hover:ring-stone-brown",
								]}
							>
								<img
									src={color.src}
									alt={`Kolor #${color.code}`}
									width="160"
									height="190"
									loading="lazy"
									class="block aspect-16/19 w-full object-cover mask-x-from-85% mask-x-to-100% mask-y-from-85% mask-y-to-100%"
								/>
								{#if badge}
									<span
										class="surface-accent absolute top-1 right-1 inline-flex min-w-5 items-center justify-center rounded-full px-1 py-0.5 text-[10px] leading-none font-bold"
									>
										{#if badge === "✓"}
											<Check class="size-3" />
										{:else}
											{badge}
										{/if}
									</span>
								{/if}
							</button>
						{/each}
					</div>
				</div>
			</section>
		</div>
	</div>
</main>

<!-- Mobile sticky bottom action bar -->
<div
	class="surface-contrast fixed right-0 bottom-0 left-0 z-40 border-t border-khaki-beige/25 px-4 py-2.5 lg:hidden"
>
	<div class="container mx-auto flex items-center justify-between gap-3">
		<div class="min-w-0">
			<p class="truncate text-sm font-bold text-soft-linen">
				{selectedBag.name}
			</p>
			<p class="text-xs text-soft-linen">
				{formatPrice(selectedBag.price)}
				{#if chosenColors.length > 0}
					· {chosenColors.map((c) => `#${c.code}`).join(" + ")}
				{/if}
			</p>
		</div>

		<button
			type="button"
			disabled={!canAddToCart}
			onclick={addToCart}
			class="surface-accent shrink-0 cursor-pointer rounded-base px-4 py-2 text-xs font-bold tracking-[0.14em] uppercase transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
		>
			Dodaj do koszyka
		</button>
	</div>
</div>
