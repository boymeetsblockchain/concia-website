<script lang="ts">
	import FinalCall from '#lib/components/FinalCall.svelte';
	import GettingStarted from '#lib/components/GettingStarted.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import HouseRules from '#lib/components/HouseRules.svelte';
	import HowItWorks from '#lib/components/HowItWorks.svelte';
	import MissedMessage from '#lib/components/MissedMessage.svelte';
	import OwnerView from '#lib/components/OwnerView.svelte';
	import Questions from '#lib/components/Questions.svelte';
	import { site } from '#lib/site.ts';

	const title = `${site.name}: AI front desk for short-lets and small hotels`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={site.description} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={site.description} />
	{#if site.url}
		<link rel="canonical" href="{site.url}/" />
		<meta property="og:url" content="{site.url}/" />
		<meta property="og:image" content="{site.url}/og.png" />
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta
			property="og:image:alt"
			content="Every guest answered. Every booking held. A sample 2-bed with Friday and Saturday night paid."
		/>
		<meta name="twitter:card" content="summary_large_image" />
	{/if}
</svelte:head>

<Hero />
<MissedMessage />
<HowItWorks />
<OwnerView />
<HouseRules />
<GettingStarted />
<Questions />
<FinalCall />
