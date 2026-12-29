<script lang="ts">
	interface Props {
		status: string;
		/** What the booked nights say, in words, so the fill is never the only sign. */
		note: string;
		tone: 'white' | 'ink' | 'green';
	}

	let { status, note, tone }: Props = $props();

	const tones = {
		white: 'bg-white text-ink',
		ink: 'bg-ink text-white',
		green: 'bg-green text-ink'
	};
</script>

<!-- One room's week. Friday and Saturday night are the ones the guest wants. -->
<div>
	<div class="flex items-baseline justify-between gap-4">
		<p class="text-4xl leading-none font-semibold tracking-tight">2-bed</p>
		<p class="text-lg leading-none font-semibold">{status}</p>
	</div>
	<div class="mt-4 grid grid-cols-5 gap-x-1 text-sm" aria-hidden="true">
		{#each ['Thu', 'Fri', 'Sat', 'Sun', 'Mon'] as night (night)}
			<span class="pb-1.5">{night}</span>
		{/each}
		<span class="h-14 bg-white"></span>
		<span
			class={[
				'col-span-2 flex h-14 items-center px-3 text-base leading-tight font-semibold transition-colors duration-200',
				tones[tone]
			]}
		>
			{note}
		</span>
		<span class="h-14 bg-white"></span>
		<span class="h-14 bg-white"></span>
	</div>
</div>
