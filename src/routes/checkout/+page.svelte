<script lang="ts">
	import Check from "@lucide/svelte/icons/check";
	import { formatPrice } from "#lib/data/bags.js";
	import {
		cart,
		deliveryOptions,
		type DeliveryMethodId,
	} from "#lib/stores/cart.svelte.js";

	let fullName = $state("");
	let email = $state("");
	let phone = $state("");
	let deliveryMethod = $state<DeliveryMethodId>("inpost");
	let parcelLocker = $state("");
	let street = $state("");
	let postalCode = $state("");
	let city = $state("");
	let notes = $state("");
	let paymentMethod = $state<"blik" | "transfer" | "card">("blik");

	let orderConfirmed = $state<{
		number: string;
		total: number;
		deliveryLabel: string;
	} | null>(null);

	const selectedDelivery = $derived(
		deliveryOptions.find((d) => d.id === deliveryMethod) ?? deliveryOptions[0],
	);
	const total = $derived(cart.subtotal + selectedDelivery.price);

	function handleSubmit(event: SubmitEvent) {
		event.preventDefault();
		if (cart.items.length === 0) return;

		orderConfirmed = {
			number: `MALU-${Math.floor(100000 + Math.random() * 900000)}`,
			total,
			deliveryLabel: selectedDelivery.label,
		};
		cart.clear();
	}
</script>

<svelte:head>
	<title>Płatność i dostawa — Malu</title>
</svelte:head>

<main class="container mx-auto space-y-4 p-4">
	<header
		class="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between"
	>
		<h1 class="text-3xl font-bold tracking-wide text-ink md:text-4xl">
			Płatność i dostawa
		</h1>
		{#if !orderConfirmed}
			<a
				href="/cart"
				class="text-sm text-onyx underline decoration-accent underline-offset-4 hover:opacity-80"
			>
				Wróć do koszyka
			</a>
		{/if}
	</header>

	{#if orderConfirmed}
		<section
			class="surface-elevated mx-auto max-w-xl space-y-3 rounded-container p-6 text-center"
		>
			<div
				class="surface-accent mx-auto inline-flex size-10 items-center justify-center rounded-full"
			>
				<Check class="size-5" />
			</div>
			<h2 class="text-2xl font-bold text-ink">
				Dziękujemy za zamówienie (mockup)
			</h2>
			<p class="text-sm text-onyx">
				Numer zamówienia: <strong>{orderConfirmed.number}</strong>
			</p>
			<p class="text-sm text-onyx">
				Dostawa: <strong>{orderConfirmed.deliveryLabel}</strong> · Do zapłaty:
				<strong>{formatPrice(orderConfirmed.total)}</strong>
			</p>
			<div class="pt-2">
				<a
					href="/shop"
					class="surface-accent inline-block rounded-base px-4 py-2 text-xs font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-90"
				>
					Wróć do sklepu
				</a>
			</div>
		</section>
	{:else if cart.items.length === 0}
		<section class="surface-elevated space-y-3 rounded-container p-6 text-center">
			<p class="text-base text-onyx">
				Koszyk jest pusty — dodaj torebkę przed przejściem do płatności.
			</p>
			<a
				href="/shop"
				class="surface-accent inline-block rounded-base px-4 py-2 text-xs font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-90"
			>
				Przejdź do sklepu
			</a>
		</section>
	{:else}
		<form
			onsubmit={handleSubmit}
			class="grid grid-cols-1 gap-4 lg:grid-cols-3"
		>
			<div class="space-y-4 lg:col-span-2">
				<!-- Contact details -->
				<fieldset class="surface-elevated space-y-3 rounded-container p-4">
					<legend class="sr-only">Dane kontaktowe</legend>
					<h2 class="text-xl font-bold tracking-wide text-ink">
						Dane kontaktowe
					</h2>

					<div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
						<label class="block space-y-1 sm:col-span-2">
							<span class="text-sm font-bold text-onyx">Imię i nazwisko</span>
							<input
								type="text"
								required
								bind:value={fullName}
								placeholder="Anna Kowalska"
								class="w-full rounded-base border-stone-brown/40 bg-soft-linen text-sm text-onyx focus:border-accent focus:ring-accent"
							/>
						</label>

						<label class="block space-y-1">
							<span class="text-sm font-bold text-onyx">E-mail</span>
							<input
								type="email"
								required
								bind:value={email}
								placeholder="anna@example.com"
								class="w-full rounded-base border-stone-brown/40 bg-soft-linen text-sm text-onyx focus:border-accent focus:ring-accent"
							/>
						</label>

						<label class="block space-y-1">
							<span class="text-sm font-bold text-onyx">Telefon</span>
							<input
								type="tel"
								required
								bind:value={phone}
								placeholder="+48 600 000 000"
								class="w-full rounded-base border-stone-brown/40 bg-soft-linen text-sm text-onyx focus:border-accent focus:ring-accent"
							/>
						</label>
					</div>
				</fieldset>

				<!-- Delivery method -->
				<fieldset class="surface-elevated space-y-3 rounded-container p-4">
					<legend class="sr-only">Sposób dostawy</legend>
					<h2 class="text-xl font-bold tracking-wide text-ink">Dostawa</h2>

					<div class="grid grid-cols-1 gap-2 sm:grid-cols-2">
						{#each deliveryOptions as option (option.id)}
							{@const checked = deliveryMethod === option.id}
							<label
								class={[
									"flex cursor-pointer items-start justify-between gap-2 rounded-inner border p-3 transition-colors",
									checked
										? "border-accent bg-soft-linen"
										: "border-stone-brown/30 bg-soft-linen/60 hover:bg-soft-linen",
								]}
							>
								<span class="flex items-start gap-2">
									<input
										type="radio"
										name="delivery"
										value={option.id}
										bind:group={deliveryMethod}
										class="mt-1 text-accent focus:ring-accent"
									/>
									<span>
										<span class="block text-sm font-bold text-onyx">
											{option.label}
										</span>
										<span class="block text-xs text-onyx">
											{option.description}
										</span>
									</span>
								</span>
								<span class="text-sm font-bold whitespace-nowrap text-onyx">
									{formatPrice(option.price)}
								</span>
							</label>
						{/each}
					</div>

					{#if deliveryMethod === "inpost"}
						<label class="block space-y-1">
							<span class="text-sm font-bold text-onyx">Kod Paczkomatu</span>
							<input
								type="text"
								required
								bind:value={parcelLocker}
								placeholder="np. WAW01M"
								class="w-full rounded-base border-stone-brown/40 bg-soft-linen text-sm text-onyx focus:border-accent focus:ring-accent"
							/>
						</label>
					{:else}
						<div class="grid grid-cols-1 gap-3 sm:grid-cols-3">
							<label class="block space-y-1 sm:col-span-3">
								<span class="text-sm font-bold text-onyx">Ulica i numer</span>
								<input
									type="text"
									required
									bind:value={street}
									placeholder="ul. Przykładowa 12/4"
									class="w-full rounded-base border-stone-brown/40 bg-soft-linen text-sm text-onyx focus:border-accent focus:ring-accent"
								/>
							</label>
							<label class="block space-y-1">
								<span class="text-sm font-bold text-onyx">Kod pocztowy</span>
								<input
									type="text"
									required
									bind:value={postalCode}
									placeholder="00-001"
									class="w-full rounded-base border-stone-brown/40 bg-soft-linen text-sm text-onyx focus:border-accent focus:ring-accent"
								/>
							</label>
							<label class="block space-y-1 sm:col-span-2">
								<span class="text-sm font-bold text-onyx">Miasto</span>
								<input
									type="text"
									required
									bind:value={city}
									placeholder="Warszawa"
									class="w-full rounded-base border-stone-brown/40 bg-soft-linen text-sm text-onyx focus:border-accent focus:ring-accent"
								/>
							</label>
						</div>
					{/if}

					<label class="block space-y-1">
						<span class="text-sm font-bold text-onyx">
							Uwagi do zamówienia (opcjonalnie)
						</span>
						<textarea
							rows="2"
							bind:value={notes}
							placeholder="np. kolor kokardki, prośba o pakowanie na prezent..."
							class="w-full rounded-base border-stone-brown/40 bg-soft-linen text-sm text-onyx focus:border-accent focus:ring-accent"
						></textarea>
					</label>
				</fieldset>

				<!-- Payment mockup -->
				<fieldset class="surface-elevated space-y-3 rounded-container p-4">
					<legend class="sr-only">Metoda płatności</legend>
					<h2 class="text-xl font-bold tracking-wide text-ink">
						Płatność (mockup)
					</h2>

					<div class="grid grid-cols-1 gap-2 sm:grid-cols-3">
						{#each [
							{ id: "blik", label: "BLIK" },
							{ id: "transfer", label: "Przelew online" },
							{ id: "card", label: "Karta płatnicza" },
						] as method (method.id)}
							<label
								class={[
									"flex cursor-pointer items-center gap-2 rounded-inner border p-3 text-sm font-bold text-onyx transition-colors",
									paymentMethod === method.id
										? "border-accent bg-soft-linen"
										: "border-stone-brown/30 bg-soft-linen/60 hover:bg-soft-linen",
								]}
							>
								<input
									type="radio"
									name="payment"
									value={method.id}
									bind:group={paymentMethod}
									class="text-accent focus:ring-accent"
								/>
								{method.label}
							</label>
						{/each}
					</div>
				</fieldset>
			</div>

			<!-- Order summary -->
			<aside
				class="surface-elevated flex h-fit flex-col gap-3 rounded-container p-4"
			>
				<h2 class="text-xl font-bold tracking-wide text-ink">
					Twoje zamówienie
				</h2>

				<ul class="space-y-2 border-t border-stone-brown/40 pt-2 text-sm text-onyx">
					{#each cart.items as item (item.id)}
						<li class="flex justify-between gap-2">
							<div>
								<p class="font-bold">
									{item.bag.name} × {item.quantity}
								</p>
								<p class="text-xs">
									Kolory: {item.colors.map((c) => `#${c.code}`).join(", ")}
								</p>
							</div>
							<span class="font-bold whitespace-nowrap">
								{formatPrice(item.bag.price * item.quantity)}
							</span>
						</li>
					{/each}
				</ul>

				<dl class="space-y-1 border-t border-stone-brown/40 pt-2 text-sm text-onyx">
					<div class="flex justify-between">
						<dt>Produkty</dt>
						<dd>{formatPrice(cart.subtotal)}</dd>
					</div>
					<div class="flex justify-between">
						<dt>{selectedDelivery.label}</dt>
						<dd>{formatPrice(selectedDelivery.price)}</dd>
					</div>
					<div
						class="flex justify-between border-t border-stone-brown/40 pt-2 text-base font-bold"
					>
						<dt>Razem</dt>
						<dd>{formatPrice(total)}</dd>
					</div>
				</dl>

				<button
					type="submit"
					class="surface-accent w-full cursor-pointer rounded-base px-4 py-2.5 text-xs font-bold tracking-[0.16em] uppercase transition-opacity hover:opacity-90"
				>
					Zamów i zapłać — {formatPrice(total)}
				</button>
			</aside>
		</form>
	{/if}
</main>
