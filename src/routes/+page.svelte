<script lang="ts">
	import Hero from '#lib/components/Hero.svelte';
	import Section from '#lib/components/Section.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import { site } from '#lib/site.ts';

	const title = `${site.name}: AI front desk for short-lets and small hotels`;
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={site.description} />
	<meta property="og:type" content="website" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={site.description} />
	<meta name="theme-color" content="#ff6fb5" />
</svelte:head>

<SiteHeader />
<main>
	<Hero />
	<!-- Headings only for now, so the header links have somewhere to land. -->
	<Section id="how-it-works" tone="cyan" title="How it works" />
	<Section id="house-rules" tone="lime" title="House rules" />
	<Section id="questions" tone="white" title="Questions" />
</main>
<SiteFooter />
