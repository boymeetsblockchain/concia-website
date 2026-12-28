<script lang="ts">
	import { resolve } from '$app/paths';
	import { nav, site } from '#lib/site.ts';
	import BellIcon from './BellIcon.svelte';
	import DemoButton from './DemoButton.svelte';
</script>

<header class="border-b-3 border-ink bg-white">
	<div class="mx-auto flex max-w-6xl items-center justify-between gap-6 px-5 py-3">
		<a href={resolve('/')} class="flex min-h-11 items-center gap-2 font-display text-2xl">
			<BellIcon class="size-9" />{site.name}
		</a>
		<nav aria-label="Main" class="ml-auto hidden gap-2 md:flex">
			{#each nav as { label, href } (href)}
				<a
					{href}
					class="inline-flex min-h-11 items-center px-3 font-bold decoration-3 underline-offset-4 hover:underline"
				>
					{label}
				</a>
			{/each}
		</nav>
		<DemoButton size="sm" />
	</div>
</header>
