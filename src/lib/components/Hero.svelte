<script lang="ts">
	import { site } from '#lib/site.ts';
	import DemoButton from './DemoButton.svelte';
	import HeroChat from './HeroChat.svelte';
</script>

<section aria-labelledby="hero-title" class="border-b-3 border-ink bg-pink">
	<div class="mx-auto max-w-6xl px-5 pt-8 pb-16 md:pt-14 md:pb-20">
		<h1 id="hero-title" class="title-hero">
			{#each site.tagline as sentence (sentence)}<span class="block">{`${sentence} `}</span>{/each}
		</h1>
		<div class="mt-6 grid gap-12 md:mt-10 lg:grid-cols-[19rem_1fr] lg:gap-14">
			<div>
				<p class="max-w-[52ch] text-lg leading-snug font-medium md:text-xl">{site.description}</p>
				<div class="mt-6"><DemoButton /></div>
			</div>
			<HeroChat />
		</div>
	</div>
</section>
