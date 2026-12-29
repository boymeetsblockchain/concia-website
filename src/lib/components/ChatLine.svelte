<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		from: 'Guest' | 'Concia';
		/** Shows the name above the message. Screen readers always get it. */
		named?: boolean;
		/** Hidden messages keep their space, so the chat never changes height. */
		hidden?: boolean;
		children: Snippet;
	}

	let { from, named = false, hidden = false, children }: Props = $props();
</script>

<li
	class={[
		'max-w-[85%] leading-snug',
		from === 'Guest' ? 'self-start' : 'self-end',
		hidden && 'invisible'
	]}
>
	<span class={named ? 'mb-1 block text-sm text-grey' : 'sr-only'}>
		{from}<span class="sr-only">:</span>
	</span>
	<p class={['px-3.5 py-2.5', from === 'Guest' ? 'bg-ink text-white' : 'bg-white']}>
		{@render children()}
	</p>
</li>
