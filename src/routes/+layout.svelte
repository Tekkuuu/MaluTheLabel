<script lang="ts">
	import "./layout.css";
	import { page } from "$app/state";
	import favicon from "#lib/assets/favicon.svg";
	import Logotype from "#lib/assets/logotype.svg?raw";
	import type { LayoutProps } from "./$types";
	import Menu from "@lucide/svelte/icons/menu";
	import ShoppingBag from "@lucide/svelte/icons/shopping-bag";
	import X from "@lucide/svelte/icons/x";
	import { cart } from "#lib/stores/cart.svelte.js";

	let { children }: LayoutProps = $props();

	const navLinks = [
		{ href: "/shop", label: "Sklep" },
		{ href: "/collection", label: "Kolekcja" },
		{ href: "/colors", label: "Dostępne kolory" },
	] as const;

	let mobileMenuOpen = $state(false);

	function isActive(href: string): boolean {
		return (
			page.url.pathname === href || page.url.pathname.startsWith(`${href}/`)
		);
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header
	class="surface-contrast sticky top-0 z-50 w-full border-b border-khaki-beige/25"
>
	<nav
		aria-label="Nawigaca"
		class="container mx-auto grid h-20 grid-cols-3 items-center px-2 md:h-24 md:px-4"
	>
		<!-- Left: Desktop links / Mobile menu button -->
		<div class="flex items-center">
			<button
				type="button"
				class="inline-flex items-center justify-center p-2 text-soft-linen transition-colors hover:text-khaki-beige md:hidden"
				aria-label={mobileMenuOpen ? "Zamknij menu" : "Otwórz menu"}
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-nav"
				onclick={() => (mobileMenuOpen = !mobileMenuOpen)}
			>
				{#if mobileMenuOpen}
					<X class="size-6" />
				{:else}
					<Menu class="size-6" />
				{/if}
			</button>

			<ul class="hidden items-center gap-6 md:flex lg:gap-8">
				{#each navLinks as link (link.href)}
					{@const active = isActive(link.href)}
					<li>
						<a
							href={link.href}
							aria-current={active ? "page" : undefined}
							class={[
								"uppercase border-b-2 transition-colors duration-150 whitespace-nowrap",
								active
									? "border-accent"
									: "border-stone-brown hover:border-khaki-beige",
							]}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>

		<!-- Center: Brand Logotype -->
		<div class="flex items-center justify-center">
			<a
				href="/"
				aria-label="Strona główna"
				onclick={() => (mobileMenuOpen = false)}
				class="brand-logo block h-12 text-logo md:h-14 [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
			>
				{@html Logotype}
			</a>
		</div>

		<!-- Right: Cart link -->
		<div class="flex items-center justify-end">
			<a
				href="/cart"
				aria-label="Koszyk"
				class="relative inline-flex items-center gap-1.5 p-2 text-soft-linen transition-colors hover:text-khaki-beige"
			>
				<ShoppingBag class="size-5" />
				{#if cart.totalItems > 0}
					<span
						class="surface-accent inline-flex min-w-5 items-center justify-center rounded-full px-1.5 py-0.5 text-xs leading-none font-bold"
					>
						{cart.totalItems}
					</span>
				{/if}
			</a>
		</div>
	</nav>

	<!-- Mobile navigation drawer -->
	{#if mobileMenuOpen}
		<div
			id="mobile-nav"
			class="border-t border-khaki-beige/25 px-6 py-5 md:hidden"
		>
			<ul class="flex flex-col gap-4">
				{#each navLinks as link (link.href)}
					{@const active = isActive(link.href)}
					<li>
						<a
							href={link.href}
							aria-current={active ? "page" : undefined}
							onclick={() => (mobileMenuOpen = false)}
							class={[
								"inline-block uppercase border-b-2 transition-colors duration-150 whitespace-nowrap",
								active
									? "border-accent"
									: "border-stone-brown hover:border-khaki-beige",
							]}
						>
							{link.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	{/if}
</header>

{@render children()}
