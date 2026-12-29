<script lang="ts">
	import ChatLine from './ChatLine.svelte';
	import RoomPanel from './RoomPanel.svelte';

	const stages = [
		{ label: 'Guest asks', shown: 2, tone: 'mist', status: 'Free' },
		{ label: 'Dates held', shown: 4, tone: 'ink', status: 'Held for 30 min' },
		{ label: 'Paid', shown: 5, tone: 'green', status: 'Paid' }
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

	// Starts on "Dates held" so the prerendered page already tells the story.
	let current = $state(1);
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

<div>
	<div
		class="needs-js mb-6 grid grid-cols-3 gap-x-3 sm:gap-x-6"
		role="group"
		aria-label="Show a step of the booking"
	>
		{#each stages as { label }, index (label)}
			<button
				type="button"
				aria-pressed={current === index}
				onclick={() => show(index)}
				class={[
					'min-h-12 cursor-pointer border-t-4 pt-2 text-left font-semibold transition-colors duration-150',
					current === index
						? 'border-ink text-ink'
						: 'border-grey/40 text-grey hover:border-grey hover:text-ink'
				]}
			>
				{label}
			</button>
		{/each}
	</div>
	<p class="sr-only" role="status">{announcement}</p>

	<div class="grid gap-6 sm:grid-cols-3">
		<RoomPanel room="2-bed" status={stage.status} tone={stage.tone} />
		<div class="border-t border-ink pt-3 sm:col-span-2">
			<p class="text-sm text-grey">Sample chat, not a real guest</p>
			<ol class="mt-5 flex flex-col gap-4">
				{#each messages as { from, text }, index (index)}
					<ChatLine {from} hidden={index >= stage.shown}>{text}</ChatLine>
				{/each}
			</ol>
		</div>
	</div>
</div>
