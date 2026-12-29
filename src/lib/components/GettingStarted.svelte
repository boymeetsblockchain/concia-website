<script lang="ts">
	import Section from './Section.svelte';

	const stops = [
		{ title: 'Share your details', text: 'Your rooms, prices and house rules.' },
		{
			title: 'Connect WhatsApp and Paystack',
			text: 'Guests pay straight into your own Paystack account.'
		},
		{
			title: 'Test it together',
			text: 'We send it the questions your guests ask and fix what’s off.'
		},
		{ title: 'Go live', text: 'Your staff approve replies at the start, so nothing surprises you.' }
	];
</script>

<Section id="getting-started" tone="mist" title="Getting started" wide>
	<!-- Drawn like a railway line: one track, four stops, green at the end -->
	<ol class="grid lg:grid-cols-4">
		{#each stops as { title, text }, index (title)}
			<li class="relative pb-10 pl-12 last:pb-0 lg:pt-14 lg:pr-6 lg:pb-0 lg:pl-0">
				{#if index < stops.length - 1}
					<span
						class="absolute top-3 left-2.5 h-full w-1 bg-ink lg:top-2.5 lg:left-3 lg:h-1 lg:w-full"
						aria-hidden="true"
					></span>
				{/if}
				<span
					class={[
						'absolute top-0 left-0 size-6 rounded-full border-4 border-ink',
						index < stops.length - 1 ? 'bg-white' : 'bg-green'
					]}
					aria-hidden="true"
				></span>
				<h3 class="text-xl leading-tight font-semibold text-balance">{title}</h3>
				<p class="mt-2 max-w-[36ch] leading-snug">{text}</p>
			</li>
		{/each}
	</ol>
</Section>
