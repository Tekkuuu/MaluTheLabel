<script lang="ts">
	import Minus from "@lucide/svelte/icons/minus";
	import Plus from "@lucide/svelte/icons/plus";
	import Trash2 from "@lucide/svelte/icons/trash-2";
	import Signet from "#lib/assets/signet.svg?raw";
	import { formatPrice } from "#lib/data/bags.js";
	import { cart } from "#lib/stores/cart.svelte.js";
</script>

<svelte:head>
	<title>Koszyk — Malu</title>
</svelte:head>

<main class="container mx-auto space-y-4 p-4">
	<header
		class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
	>
		<h1 class="text-3xl font-bold tracking-wide text-ink md:text-4xl">
			Koszyk
		</h1>
		<a
			href="/shop"
			class="text-sm text-onyx underline decoration-accent underline-offset-4 hover:opacity-80"
		>
			Wróć do sklepu
		</a>
	</header>

	{#if cart.items.length === 0}
		<section class="surface-elevated space-y-3 rounded-container p-6 text-center">
			<p class="text-base text-onyx">Twój koszyk jest pusty.</p>
			<a
				href="/shop"
				class="surface-accent inline-block rounded-base px-4 py-2 text-xs font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-90"
			>
				Przejdź do sklepu
			</a>
		</section>
	{:else}
		<div class="grid grid-cols-1 gap-4 lg:grid-cols-3">
			<!-- Cart items -->
			<ul class="space-y-2 lg:col-span-2">
				{#each cart.items as item (item.id)}
					<li
						class="surface-elevated flex items-center gap-3 rounded-container p-3"
					>
						{#if item.bag.image}
							<img
								src={item.bag.image}
								alt={item.bag.name}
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
								<h2 class="text-lg font-bold text-ink">
									{item.bag.name}
								</h2>
								<span class="font-bold whitespace-nowrap text-onyx">
									{formatPrice(item.bag.price * item.quantity)}
								</span>
							</div>

							<div class="flex flex-wrap items-center gap-1.5">
								<span class="text-xs text-onyx">Kolory:</span>
								{#each item.colors as color (color.id)}
									<span
										class="inline-flex items-center gap-1 rounded-base bg-soft-linen/70 px-1.5 py-0.5 text-xs text-onyx"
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
							</div>

							<div class="flex items-center justify-between pt-1">
								<div class="inline-flex items-center gap-1">
									<button
										type="button"
										onclick={() => cart.updateQuantity(item.id, -1)}
										aria-label="Zmniejsz ilość"
										class="inline-flex size-7 cursor-pointer items-center justify-center rounded-base bg-soft-linen text-onyx hover:opacity-80"
									>
										<Minus class="size-3.5" />
									</button>
									<span class="min-w-7 text-center text-sm font-bold text-onyx">
										{item.quantity}
									</span>
									<button
										type="button"
										onclick={() => cart.updateQuantity(item.id, 1)}
										aria-label="Zwiększ ilość"
										class="inline-flex size-7 cursor-pointer items-center justify-center rounded-base bg-soft-linen text-onyx hover:opacity-80"
									>
										<Plus class="size-3.5" />
									</button>
								</div>

								<button
									type="button"
									onclick={() => cart.removeItem(item.id)}
									aria-label="Usuń z koszyka"
									class="inline-flex cursor-pointer items-center gap-1 text-xs text-onyx hover:underline"
								>
									<Trash2 class="size-3.5" />
									Usuń
								</button>
							</div>
						</div>
					</li>
				{/each}
			</ul>

			<!-- Summary -->
			<aside
				class="surface-elevated flex h-fit flex-col gap-3 rounded-container p-4"
			>
				<h2 class="text-xl font-bold tracking-wide text-ink">Podsumowanie</h2>

				<dl class="space-y-1.5 border-t border-stone-brown/40 pt-2 text-sm text-onyx">
					<div class="flex justify-between">
						<dt>Produkty ({cart.totalItems})</dt>
						<dd class="font-bold">{formatPrice(cart.subtotal)}</dd>
					</div>
					<div class="flex justify-between">
						<dt>Dostawa</dt>
						<dd>od 17 zł</dd>
					</div>
				</dl>

				<a
					href="/checkout"
					class="surface-accent block w-full rounded-base px-4 py-2.5 text-center text-xs font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-90"
				>
					Przejdź do płatności
				</a>
			</aside>
		</div>
	{/if}
</main>
