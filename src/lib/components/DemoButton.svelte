<script lang="ts">
	import { demoHref } from '#lib/site.ts';

	interface Props {
		/** Use ink on a green section. */
		tone?: 'green' | 'ink';
		size?: 'sm' | 'lg';
	}

	let { tone = 'green', size = 'lg' }: Props = $props();
</script>

<a
	href={demoHref}
	class={[
		'inline-flex items-center font-semibold whitespace-nowrap transition-colors duration-150',
		tone === 'green'
			? 'bg-green text-ink hover:bg-ink hover:text-white in-[.on-dark]:hover:bg-white in-[.on-dark]:hover:text-ink'
			: 'bg-ink text-white hover:bg-white hover:text-ink',
		size === 'lg' ? 'min-h-14 px-6 text-xl' : 'min-h-11 px-4 text-base'
	]}
>
	Book a demo
</a>
