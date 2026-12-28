<script lang="ts">
	import { demoHref } from '#lib/site.ts';

	interface Props {
		/** Use white on a yellow section, where the usual yellow would disappear. */
		tone?: 'yellow' | 'white';
		size?: 'sm' | 'lg';
	}

	let { tone = 'yellow', size = 'lg' }: Props = $props();
</script>

<a
	href={demoHref}
	class={[
		'inline-flex press items-center justify-center font-extrabold whitespace-nowrap',
		tone === 'yellow' ? 'bg-yellow' : 'bg-white',
		size === 'lg' ? 'min-h-14 brutal px-7 text-xl' : 'min-h-11 brutal-sm px-4 text-base'
	]}
>
	Book a demo
</a>
