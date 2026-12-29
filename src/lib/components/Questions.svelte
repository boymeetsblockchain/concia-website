<script lang="ts">
	import { demoHref } from '#lib/site.ts';
	import Section from './Section.svelte';

	const questions = [
		{
			q: 'Will it replace my staff?',
			a: 'No. It handles routine questions and passes the rest to them.'
		},
		{
			q: 'Where does the money go?',
			a: 'Straight to your own Paystack account.'
		},
		{
			q: 'What if it doesn’t know the answer?',
			a: 'It says so and alerts your staff.'
		},
		{
			q: 'Can I keep my WhatsApp number?',
			a: 'Usually. We check with you before changing anything.'
		},
		{
			q: 'Does it sync with Airbnb?',
			a: 'Not yet. Your staff can block those dates in the calendar.'
		}
	];
</script>

{#snippet question(text: string)}
	<summary
		class="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-4 text-xl leading-tight font-semibold [&::-webkit-details-marker]:hidden"
	>
		{text}
		<!-- A plus that loses its upright when open -->
		<svg viewBox="0 0 20 20" class="size-5 shrink-0" aria-hidden="true">
			<path d="M0 8.5h20v3H0z" />
			<path d="M8.5 0h3v20h-3z" class="group-open:hidden" />
		</svg>
	</summary>
{/snippet}

<Section id="questions" title="Questions">
	<div class="border-b border-ink">
		{#each questions as { q, a } (q)}
			<details class="group border-t border-ink">
				{@render question(q)}
				<p class="max-w-[60ch] pb-6">{a}</p>
			</details>
		{/each}
		<details class="group border-t border-ink">
			{@render question('What does it cost?')}
			<p class="max-w-[60ch] pb-6">
				<a href={demoHref} class="font-semibold underline underline-offset-4">Contact us</a> and we’ll
				go through it with you.
			</p>
		</details>
	</div>
</Section>
