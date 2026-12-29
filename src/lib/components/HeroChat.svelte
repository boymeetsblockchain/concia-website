<script lang="ts">
	import BookingStrip from './BookingStrip.svelte';
	import ChatLine from './ChatLine.svelte';

	const stages = [
		{ label: 'Guest asks', shown: 2, tone: 'white', status: 'Free', note: 'Free' },
		{
			label: 'Dates held',
			shown: 4,
			tone: 'ink',
			status: 'Held for 30 min',
			note: 'Until 11:14pm'
		},
		{ label: 'Paid', shown: 5, tone: 'green', status: 'Paid', note: '₦180,000' }
	] as const;

	const messages = [
		{ from: 'Guest', text: 'Hi, is the 2-bed free this weekend?' },
		{
			from: 'Concia',
			text: 'Yes, it’s free Friday to Sunday: ₦180,000 for 2 nights, up to 4 guests. Shall I hold it for you for 30 minutes?'
		},
		{ from: 'Guest', text: 'Yes please' },
		{ from: 'Concia', text: 'Done, it’s yours until 11:14pm. Here’s your secure payment link.' },
		{
			from: 'Concia',
			text: 'Payment received. You’re booked, and directions are on the way.'
		}
	] as const;

	// Starts on "Paid", so the whole story is there before anyone taps, or without JavaScript.
	let current = $state(2);
	let announcement = $state('');

	const stage = $derived(stages[current]);

	function show(index: number) {
		if (index === current) return;
		current = index;
		announcement = `${stages[index].label}. 2-bed: ${stages[index].status}. ${messages[stages[index].shown - 1].text}`;
	}
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- fixed markup: the buttons do nothing without JavaScript -->
	{@html '<noscript><style>.needs-js{display:none!important}</style></noscript>'}
</svelte:head>

<div class="bg-mist p-4 sm:p-6">
	<div
		class="needs-js mb-6 grid grid-cols-3 border border-ink bg-white"
		role="group"
		aria-label="Show a step of the booking"
	>
		{#each stages as { label }, index (label)}
			<button
				type="button"
				aria-pressed={current === index}
				onclick={() => show(index)}
				class={[
					'min-h-12 cursor-pointer border-ink px-1 text-base font-semibold transition-colors duration-150 not-first:border-l',
					current === index ? 'bg-ink text-white' : 'hover:bg-mist'
				]}
			>
				{label}
			</button>
		{/each}
	</div>
	<p class="sr-only" role="status">{announcement}</p>

	<BookingStrip status={stage.status} note={stage.note} tone={stage.tone} />

	<div class="mt-6 border-t border-ink pt-3">
		<p class="text-sm text-grey">Sample chat, not a real guest</p>
		<ol class="mt-4 flex flex-col gap-2">
			{#each messages as { from, text }, index (index)}
				<ChatLine {from} named={index < 2} hidden={index >= stage.shown}>{text}</ChatLine>
			{/each}
		</ol>
	</div>
</div>
