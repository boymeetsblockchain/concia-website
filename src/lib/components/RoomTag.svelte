<script lang="ts">
	import KeyIcon from './KeyIcon.svelte';

	interface Props {
		room: string;
		status: string;
		tone?: 'white' | 'yellow' | 'lime';
		large?: boolean;
	}

	let { room, status, tone = 'white', large = false }: Props = $props();

	const tones = { white: 'bg-white', yellow: 'bg-yellow', lime: 'bg-lime' };
	let hanging: HTMLElement;

	/** Swings the tag on its hook, to show which key just changed. */
	export function swing() {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		hanging.animate(
			[0, 7, -5, 3, -1.5, 0].map((deg) => ({ transform: `rotate(${deg}deg)` })),
			{ duration: 700, easing: 'ease-out' }
		);
	}
</script>

<div class="flex flex-col items-center">
	<span class="z-10 size-4 rounded-full border-3 border-white bg-ink" aria-hidden="true"></span>
	<div bind:this={hanging} class="-mt-2 flex w-full origin-top flex-col items-center">
		<KeyIcon class={large ? 'w-7 sm:w-10' : 'w-5'} />
		<div
			class={[
				'w-full rounded border-2 border-ink text-center transition-colors duration-150',
				large ? '-mt-2 px-4 py-3 sm:py-5' : '-mt-1 px-1 py-2',
				tones[tone]
			]}
		>
			<p
				class={large ? 'font-display text-2xl leading-tight sm:text-4xl' : 'text-sm font-extrabold'}
			>
				{room}
			</p>
			<p class={large ? 'text-lg font-extrabold' : 'text-sm'}>{status}</p>
		</div>
	</div>
</div>
