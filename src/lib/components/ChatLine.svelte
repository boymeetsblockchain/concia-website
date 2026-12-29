<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		from: 'Guest' | 'Concia';
		/** Hidden messages keep their space, so the chat never changes height. */
		hidden?: boolean;
		children: Snippet;
	}

	let { from, hidden = false, children }: Props = $props();
</script>

<li class={['grid grid-cols-[4.5rem_1fr] leading-snug', hidden && 'invisible']}>
	<span class={from === 'Concia' ? 'font-semibold' : 'text-grey'}>
		{from}<span class="sr-only">:</span>
	</span>
	<p class={from === 'Concia' ? 'font-medium' : 'text-grey'}>{@render children()}</p>
</li>
