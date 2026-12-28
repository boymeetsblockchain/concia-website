<script lang="ts">
	let { class: className = 'size-8' }: { class?: string } = $props();
</script>

<!-- Desk bell -->
<svg viewBox="0 0 32 32" class={className} aria-hidden="true" stroke="#111" stroke-width="2.5">
	<path d="M16 6v4M12.5 5h7" stroke-linecap="round" />
	<path d="M5 23a11 11 0 0 1 22 0z" fill="#ff6fb5" stroke-linejoin="round" />
	<rect x="3" y="23" width="26" height="5" rx="1" fill="#fff" />
</svg>
