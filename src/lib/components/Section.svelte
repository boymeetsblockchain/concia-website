<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		title: string;
		tone?: 'white' | 'mist' | 'red' | 'ink';
		children?: Snippet;
	}

	let { id, title, tone = 'white', children }: Props = $props();

	const tones = {
		white: 'bg-white',
		mist: 'bg-mist',
		red: 'on-dark bg-red text-white',
		ink: 'on-dark bg-ink text-white'
	};
</script>

<!-- Title in columns 1 to 4, content in columns 5 to 12 -->
<section {id} aria-labelledby="{id}-title" class={tones[tone]}>
	<div class="frame">
		<div class={['grid-swiss gap-y-10 py-16 md:py-28', tone === 'white' && 'border-t border-ink']}>
			<h2 id="{id}-title" class="title-section text-balance lg:col-span-4">{title}</h2>
			<div class="lg:col-span-8">{@render children?.()}</div>
		</div>
	</div>
</section>
