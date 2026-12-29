<script lang="ts">
	import KeyIcon from './KeyIcon.svelte';

	interface Props {
		room: string;
		/** The one status that matters, shown in words as well as colour. */
		status: string;
		tone: 'mist' | 'ink' | 'green';
	}

	let { room, status, tone }: Props = $props();

	const tones = { mist: 'bg-mist text-ink', ink: 'bg-ink text-white', green: 'bg-green text-ink' };
</script>

<div
	class={[
		'flex justify-between gap-4 p-4 transition-colors duration-200 sm:flex-col sm:p-5',
		tones[tone]
	]}
>
	<div>
		<p class="text-5xl leading-none font-semibold tracking-tighter sm:text-6xl">{room}</p>
		<p class="mt-2 text-xl leading-tight font-medium">{status}</p>
	</div>
	<KeyIcon class="w-9 sm:w-24 sm:self-end" />
</div>
