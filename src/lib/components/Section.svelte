<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		title: string;
		tone: 'white' | 'ink' | 'pink' | 'yellow' | 'lime' | 'cyan' | 'orange';
		children?: Snippet;
	}

	let { id, title, tone, children }: Props = $props();

	const tones = {
		white: 'bg-white',
		ink: 'on-ink bg-ink text-white',
		pink: 'bg-pink',
		yellow: 'bg-yellow',
		lime: 'bg-lime',
		cyan: 'bg-cyan',
		orange: 'bg-orange'
	};
</script>

<section {id} aria-labelledby="{id}-title" class={['border-b-3 border-ink', tones[tone]]}>
	<div class="mx-auto max-w-6xl px-5 py-16 md:py-24">
		<h2 id="{id}-title" class="title-section text-balance">{title}</h2>
		{@render children?.()}
	</div>
</section>
