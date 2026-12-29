<script lang="ts">
	import Section from './Section.svelte';

	const nights = ['Thu', 'Fri', 'Sat', 'Sun', 'Mon', 'Tue', 'Wed'];

	type Status = 'Free' | 'Held' | 'Paid' | 'Blocked';
	const fills: Record<Status, string> = {
		Free: 'text-grey',
		Held: 'bg-ink font-semibold text-white',
		Paid: 'bg-green font-semibold',
		Blocked: 'bg-mist'
	};

	// Each room's spans add up to seven nights.
	const rooms: { name: string; spans: [Status, number][] }[] = [
		{
			name: 'Studio',
			spans: [
				['Paid', 3],
				['Free', 2],
				['Paid', 2]
			]
		},
		{
			name: '1-bed',
			spans: [
				['Free', 2],
				['Blocked', 3],
				['Free', 2]
			]
		},
		{
			name: '2-bed',
			spans: [
				['Free', 1],
				['Held', 2],
				['Free', 4]
			]
		},
		{
			name: '3-bed',
			spans: [
				['Paid', 4],
				['Free', 3]
			]
		}
	];
</script>

<Section
	id="owner-view"
	title="What you see"
	intro="Every room, every night and every chat that needs you, in one place."
	wide
>
	<div class="grid-swiss gap-y-12">
		<div class="lg:col-span-8">
			<table class="w-full table-fixed border-collapse text-left text-sm sm:text-base">
				<caption class="mb-3 text-left text-sm text-grey">
					Sample calendar, not a real property
				</caption>
				<thead>
					<tr class="border-b border-ink">
						<th scope="col" class="w-14 py-2 font-semibold sm:w-24">Room</th>
						{#each nights as night (night)}
							<th scope="col" class="py-2 pl-1 font-normal sm:pl-3">{night}</th>
						{/each}
					</tr>
				</thead>
				<tbody>
					{#each rooms as { name, spans } (name)}
						<tr class="border-b border-ink">
							<th scope="row" class="h-16 font-semibold sm:h-20">{name}</th>
							{#each spans as [status, count], index (index)}
								<td colspan={count} class={['pl-1 sm:pl-3', fills[status]]}>{status}</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
			<p class="mt-4 max-w-[60ch] text-sm text-grey">
				Blocked nights are ones your staff close by hand, such as an Airbnb booking.
			</p>
		</div>

		<ul class="lg:col-span-4 lg:pt-8">
			<li class="on-dark bg-ink p-5 text-white">
				<h3 class="text-xl font-semibold">Needs a person</h3>
				<p class="mt-1 leading-snug">
					A Studio guest wants to change dates after paying. Concia has passed the chat to you.
				</p>
			</li>
			<li class="border-b border-ink py-5">
				<h3 class="text-xl font-semibold">Unpaid hold</h3>
				<p class="mt-1 leading-snug">
					2-bed, Friday to Sunday, <span class="font-semibold">₦180,000</span>. Held until 11:14pm.
				</p>
			</li>
			<li class="border-b border-ink py-5">
				<h3 class="text-xl font-semibold">Recovered booking</h3>
				<p class="mt-1 leading-snug">
					3-bed, Thursday to Monday. The guest wrote at night, when no one was at the desk.
				</p>
			</li>
		</ul>
	</div>
</Section>
