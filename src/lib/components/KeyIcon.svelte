<script lang="ts">
	let { class: className = 'w-6' }: { class?: string } = $props();
</script>

<!-- Room key, hanging bow-up -->
<svg viewBox="0 0 28 64" class={className} aria-hidden="true">
	<path
		d="M14 2a12 12 0 0 0-4 23.3V61h8v-6h6v-6h-6v-4h5v-6h-5V25.3A12 12 0 0 0 14 2zm0 7a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9z"
		fill="#fff"
		fill-rule="evenodd"
		stroke="#111"
		stroke-width="2.5"
		stroke-linejoin="round"
	/>
	<!-- The hook it hangs on -->
	<circle cx="14" cy="13.5" r="2.5" fill="#ff6fb5" />
</svg>
