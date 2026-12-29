<script lang="ts">
	import { site } from '#lib/site.ts';
	import DemoButton from './DemoButton.svelte';
	import HeroChat from './HeroChat.svelte';
</script>

<section aria-labelledby="hero-title" class="frame pt-8 pb-16 md:pt-8 md:pb-24">
	<div class="grid-swiss gap-y-12">
		<div class="lg:col-span-6">
			<!-- Pulled left a hair so the E lines up with the text below it -->
			<h1 id="hero-title" class="-ml-[0.05em] title-hero">
				{#each site.tagline as sentence (sentence)}<span class="block">
						{`${sentence} `}
					</span>{/each}
			</h1>
			<p class="mt-6 max-w-[46ch] text-xl leading-snug md:mt-8">{site.description}</p>
			<div class="mt-7"><DemoButton /></div>
		</div>
		<div class="lg:col-span-6"><HeroChat /></div>
	</div>
</section>
