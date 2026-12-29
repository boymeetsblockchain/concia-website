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

<li
	class={[
		'flex max-w-[88%] flex-col',
		from === 'Guest' ? 'items-start self-start' : 'items-end self-end',
		hidden && 'invisible'
	]}
>
	<span class="text-sm font-bold">{from}<span class="sr-only">:</span></span>
	<p
		class={[
			'rounded border-2 border-ink px-3 py-2 text-base leading-snug',
			from === 'Guest' ? 'bg-ink text-white' : 'bg-white'
		]}
	>
		{@render children()}
	</p>
</li>
