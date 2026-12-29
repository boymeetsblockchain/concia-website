<script lang="ts">
	import Section from './Section.svelte';
</script>

{#snippet moment(time: string, text: string)}
	<li class="grid grid-cols-[6rem_1fr] border-t border-white pt-3 pb-5 leading-snug">
		<span class="font-semibold tabular-nums">{time}</span>
		<span>{text}</span>
	</li>
{/snippet}

<Section
	id="missed-message"
	tone="ink"
	title="One message, two evenings"
	intro="At 11:42pm a guest writes: “Do you have a room for tomorrow night?” This is an example, not a real guest."
>
	<div class="grid gap-x-6 gap-y-14 sm:grid-cols-2">
		<div class="flex flex-col">
			<h3 class="mb-5 text-xl font-semibold">Without Concia</h3>
			<!-- The empty space is the point: nobody answers for hours -->
			<ol class="flex grow flex-col justify-between gap-y-24">
				{@render moment('11:42pm', 'The guest asks. Everyone is asleep.')}
				{@render moment('8:15am', 'You reply. The guest has booked somewhere else.')}
			</ol>
		</div>
		<div>
			<h3 class="mb-5 text-xl font-semibold">With Concia</h3>
			<ol>
				{@render moment('11:42pm', 'The guest asks.')}
				{@render moment('11:43pm', 'Concia replies with the price and what’s free.')}
				{@render moment('11:45pm', 'The guest says yes. The dates are held for 30 minutes.')}
				<li class="grid grid-cols-[6rem_1fr] bg-green py-5 leading-snug font-semibold text-ink">
					<span class="pl-3 tabular-nums">11:52pm</span>
					<span class="pr-3">Paid and booked.</span>
				</li>
			</ol>
		</div>
	</div>
</Section>
