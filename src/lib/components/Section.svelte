<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		id: string;
		title: string;
		tone?: 'white' | 'mist' | 'ink';
		/** One or two sentences beside the title. */
		intro?: string;
		/** Gives the content all 12 columns, below the title, instead of columns 5 to 12. */
		wide?: boolean;
		children: Snippet;
	}

	let { id, title, tone = 'white', intro, wide = false, children }: Props = $props();

	const tones = { white: 'bg-white', mist: 'bg-mist', ink: 'on-dark bg-ink text-white' };
</script>

<!-- app.css draws a rule between two white sections that touch -->
<section {id} data-tone={tone} aria-labelledby="{id}-title" class={tones[tone]}>
	<div class="frame">
		<div class="section-inner grid-swiss gap-y-10 py-16 md:py-28">
			<h2 id="{id}-title" class="title-section text-balance lg:col-span-4">{title}</h2>
			{#if intro}
				<p class="max-w-[46ch] text-xl leading-snug lg:col-span-8">{intro}</p>
			{/if}
			<div class={wide ? 'lg:col-span-12' : 'lg:col-span-8 lg:col-start-5'}>
				{@render children()}
			</div>
		</div>
	</div>
</section>
