<script lang="ts">
	import KeyIcon from './KeyIcon.svelte';
	import Section from './Section.svelte';

	// Fills match the room panel in the hero: free, held, paid.
	const steps = [
		{
			title: 'Guest asks',
			fill: 'bg-mist text-ink',
			text: 'A guest messages you on WhatsApp. Concia checks your calendar and replies with what’s free and what it costs.'
		},
		{
			title: 'Dates held',
			fill: 'bg-ink text-white',
			text: 'When the guest says yes, Concia holds the dates for 30 minutes and sends a secure payment link.'
		},
		{
			title: 'Payment confirmed',
			fill: 'bg-green text-ink',
			text: 'Once the payment is verified, Concia confirms the booking and sends directions.'
		}
	];
</script>

<Section id="how-it-works" title="How it works">
	<ol class="grid gap-y-8 sm:gap-y-6">
		{#each steps as { title, fill, text } (title)}
			<li class="grid grid-cols-[4.5rem_1fr] gap-x-5 sm:grid-cols-[1fr_3fr] sm:gap-x-6">
				<div class={['flex items-center justify-center py-5 sm:py-8', fill]}>
					<KeyIcon class="w-7 sm:w-10" />
				</div>
				<div class="sm:border-t sm:border-ink sm:pt-4">
					<h3 class="text-2xl font-semibold tracking-tight">{title}</h3>
					<p class="mt-2 max-w-[48ch]">{text}</p>
				</div>
			</li>
		{/each}
	</ol>
</Section>
