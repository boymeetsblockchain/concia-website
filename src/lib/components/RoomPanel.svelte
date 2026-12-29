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
	<div
		bind:this={hanging}
		class="flex w-full origin-[50%_14px] flex-col items-center sm:origin-[50%_27px]"
	>
		<KeyIcon class={large ? 'w-7 sm:w-14' : 'w-5'} />
		<div
			class={[
				'w-full text-center transition-colors duration-150',
				large ? 'tag-large -mt-1 px-4 py-3 sm:py-7' : 'tag-small -mt-0.5 px-1 py-2',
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

<style>
	/* Clipped top corners, like a luggage tag */
	.tag-large,
	.tag-small {
		clip-path: polygon(
			var(--cut) 0,
			calc(100% - var(--cut)) 0,
			100% var(--cut),
			100% 100%,
			0 100%,
			0 var(--cut)
		);
	}
	.tag-large {
		--cut: 22px;
	}
	.tag-small {
		--cut: 9px;
	}
</style>
