<script lang="ts">
	import { site } from '#lib/site.ts';

	// Replace each of these with the real answer, then remove the noindex tag below.
	const missing = [
		'What guest and owner information Concia collects',
		'Why it is collected and who it is shared with',
		'Where it is stored and for how long',
		'How to see, correct or delete it',
		'Who to contact about privacy'
	];
</script>

<svelte:head>
	<title>Privacy | {site.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="frame grid-swiss gap-y-10 pt-8 pb-16 md:pt-16 md:pb-28">
	<h1 class="title-section lg:col-span-4">Privacy</h1>
	<div class="grid gap-y-12 lg:col-span-8">
		<section>
			<h2 class="text-2xl font-semibold tracking-tight">This website</h2>
			<p class="mt-3 max-w-[60ch]">
				This website has no forms, advertising or analytics, and it sets no cookies.
			</p>
		</section>
		<section>
			<h2 class="text-2xl font-semibold tracking-tight">The Concia service</h2>
			<ul class="mt-4 border-b border-ink">
				{#each missing as item (item)}
					<li
						class="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-ink py-4"
					>
						<span>{item}</span>
						<span class="border border-dashed border-ink px-2 py-1 text-sm">To be added</span>
					</li>
				{/each}
			</ul>
		</section>
	</div>
</div>
