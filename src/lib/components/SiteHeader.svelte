<script lang="ts">
	import { resolve } from '$app/paths';
	import { nav, site } from '#lib/site.ts';
	import DemoButton from './DemoButton.svelte';
</script>

<header class="frame flex items-center justify-between gap-6 py-4 lg:grid-swiss">
	<a
		href={resolve('/')}
		class="flex min-h-11 items-center text-2xl font-semibold tracking-tight lg:col-span-6"
	>
		{site.name}
	</a>
	<nav
		aria-label="Main"
		class="ml-auto hidden gap-7 md:flex lg:col-span-4 lg:ml-0 lg:gap-5 xl:gap-7"
	>
		{#each nav as { label, href } (href)}
			<a
				{href}
				class="inline-flex min-h-11 items-center font-medium decoration-2 underline-offset-4 hover:underline"
			>
				{label}
			</a>
		{/each}
	</nav>
	<div class="lg:col-span-2 lg:justify-self-end"><DemoButton size="sm" /></div>
</header>
