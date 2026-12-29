<script lang="ts">
	import { resolve } from '$app/paths';
	import { site } from '#lib/site.ts';

	interface Props {
		title?: string;
		text?: string;
	}

	let {
		title = 'This page doesn’t exist.',
		text = 'The link may be old or mistyped. Everything about Concia is on the home page.'
	}: Props = $props();
</script>

<svelte:head>
	<title>{title} | {site.name}</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="frame pt-8 pb-16 md:pt-16 md:pb-28">
	<h1 class="-ml-[0.05em] max-w-[14ch] title-hero">{title}</h1>
	<p class="mt-6 max-w-[46ch] text-xl leading-snug md:mt-8">{text}</p>
	<a
		href={resolve('/')}
		class="mt-7 inline-flex min-h-14 items-center bg-ink px-6 text-xl font-semibold text-white hover:underline"
	>
		Go to the home page
	</a>
</div>
