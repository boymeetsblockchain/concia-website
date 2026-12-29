<script lang="ts">
	import { site } from '#lib/site.ts';
	import DemoButton from './DemoButton.svelte';
	import HeroChat from './HeroChat.svelte';
</script>

<section aria-labelledby="hero-title" class="frame pt-8 pb-16 md:pt-16 md:pb-28">
	<!-- Pulled left a hair so the E lines up with the text below it -->
	<h1 id="hero-title" class="-ml-[0.05em] title-hero">
		{#each site.tagline as sentence (sentence)}<span class="block">{`${sentence} `}</span>{/each}
	</h1>
	<div class="mt-6 grid-swiss gap-y-14 md:mt-14">
		<div class="lg:col-span-4">
			<p class="max-w-[34ch] text-xl leading-snug">{site.description}</p>
			<div class="mt-7"><DemoButton /></div>
		</div>
		<div class="lg:col-span-8"><HeroChat /></div>
	</div>
</section>
