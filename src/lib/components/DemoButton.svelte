<script lang="ts">
	import { demoHref } from '#lib/site.ts';

	interface Props {
		/** Use white on a red or black section. */
		tone?: 'red' | 'white';
		size?: 'sm' | 'lg';
	}

	let { tone = 'red', size = 'lg' }: Props = $props();
</script>

<a
	href={demoHref}
	class={[
		'inline-flex items-center font-semibold whitespace-nowrap transition-colors duration-150',
		tone === 'red' ? 'bg-red text-white hover:bg-ink' : 'bg-white text-ink hover:bg-mist',
		size === 'lg' ? 'min-h-14 px-6 text-xl' : 'min-h-11 px-4 text-base'
	]}
>
	Book a demo
</a>
