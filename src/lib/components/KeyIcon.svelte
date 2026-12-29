<script lang="ts">
	let { class: className = 'w-10' }: { class?: string } = $props();
</script>

<!-- Room key pictogram: a circle, a bar and two teeth. Takes the text colour. -->
<svg viewBox="0 0 48 112" class={className} aria-hidden="true" fill="currentColor">
	<path
		fill-rule="evenodd"
		d="M24 0a24 24 0 1 1 0 48 24 24 0 0 1 0-48zm0 14a10 10 0 1 0 0 20 10 10 0 0 0 0-20z"
	/>
	<path d="M18 46h12v28h14v10H30v8h14v10H30v10H18z" />
</svg>
