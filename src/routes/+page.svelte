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
</svelte:head>

<Hero />
<MissedMessage />
<HowItWorks />
<OwnerView />
<HouseRules />
<GettingStarted />
<Questions />
<FinalCall />
