<script lang="ts">
	import ChatBubble from './ChatBubble.svelte';
	import RoomTag from './RoomTag.svelte';

	const stages = [
		{ label: 'Guest asks', shown: 2, tone: 'white', status: 'Free' },
		{ label: 'Dates held', shown: 4, tone: 'yellow', status: 'Held for 30 min' },
		{ label: 'Paid', shown: 5, tone: 'lime', status: 'Paid' }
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
	let twoBed: { swing: () => void };

	const stage = $derived(stages[current]);

	function show(index: number) {
		if (index === current) return;
		current = index;
		announcement = `${stages[index].label}. 2-bed: ${stages[index].status}. ${messages[stages[index].shown - 1].text}`;
		twoBed.swing();
	}
</script>

<svelte:head>
	<!-- eslint-disable-next-line svelte/no-at-html-tags -- fixed markup: the buttons do nothing without JavaScript -->
	{@html '<noscript><style>.needs-js{display:none!important}</style></noscript>'}
</svelte:head>

<div class="grid gap-4">
	<div class="needs-js flex gap-2 sm:gap-3" role="group" aria-label="Show a step of the booking">
		{#each stages as { label }, index (label)}
			<button
				type="button"
				aria-pressed={current === index}
				onclick={() => show(index)}
				class={[
					'min-h-11 flex-auto cursor-pointer rounded border-3 border-ink px-2 text-base font-extrabold sm:flex-none sm:px-5',
					current === index ? 'bg-ink text-white' : 'bg-white hover:underline'
				]}
			>
				{label}
			</button>
		{/each}
	</div>
	<p class="sr-only" role="status">{announcement}</p>

	<div class="mr-1.5 grid brutal bg-white sm:grid-cols-[17rem_1fr]">
		<div class="flex flex-col gap-8 bg-ink px-5 pt-4 pb-5 text-ink sm:justify-evenly">
			<RoomTag bind:this={twoBed} room="2-bed" status={stage.status} tone={stage.tone} large />
			<div class="hidden grid-cols-3 gap-3 sm:grid">
				{#each ['Studio', '1-bed', '3-bed'] as room (room)}
					<RoomTag {room} status="Free" />
				{/each}
			</div>
		</div>
		<div class="p-4 sm:p-5">
			<p class="border-b-2 border-ink pb-2 text-sm font-bold">Sample chat, not a real guest</p>
			<ol class="mt-3 flex flex-col gap-2.5">
				{#each messages as { from, text }, index (index)}
					<ChatBubble {from} hidden={index >= stage.shown}>{text}</ChatBubble>
				{/each}
			</ol>
		</div>
	</div>
</div>
