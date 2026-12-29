<script lang="ts">
	import Section from './Section.svelte';

	const rules = [
		{
			rule: 'Never invents a price',
			why: 'It quotes the prices you give it. If it doesn’t know, it says so and alerts your staff.'
		},
		{
			rule: 'Never accepts a payment screenshot',
			why: 'A booking is confirmed only when the payment itself is verified.'
		},
		{
			rule: 'Never double-books',
			why: 'Dates that are held or paid are not offered to anyone else.'
		},
		{
			rule: 'Hands difficult chats to your staff',
			why: 'When a chat needs judgement, a person takes over.'
		}
	];
</script>

<Section id="house-rules" title="House rules" intro="Concia follows these in every chat." wide>
	<ul class="border-b border-ink">
		{#each rules as { rule, why } (rule)}
			<li class="grid-swiss items-baseline gap-y-2 border-t border-ink py-6 md:py-8">
				<h3
					class="text-2xl leading-tight font-semibold tracking-tight text-balance md:text-3xl lg:col-span-8 lg:text-4xl"
				>
					{rule}
				</h3>
				<p class="max-w-[42ch] lg:col-span-4">{why}</p>
			</li>
		{/each}
	</ul>
</Section>
