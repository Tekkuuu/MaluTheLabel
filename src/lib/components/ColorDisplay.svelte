<script lang="ts">
	import type { ColorSwatch } from "#lib/data/colors.js";

	interface Props {
		color: ColorSwatch;
	}

	let { color }: Props = $props();
</script>

<figure class="overflow-hidden bg-soft-linen rounded-container">
	<img
		src={color.src}
		alt={`Kolor sznurka #${color.code}`}
		width="160"
		height="190"
		loading="lazy"
		class="block aspect-16/19 w-full object-cover mask-x-from-95% mask-x-to-100% mask-y-from-95% mask-y-to-100%"
	/>
</figure>
