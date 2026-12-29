<script lang="ts">
	import { page } from '$app/state';
	import NotFound from '#lib/components/NotFound.svelte';
</script>

{#if page.status === 404}
	<NotFound />
{:else}
	<NotFound
		title="This page didn’t load."
		text="Something went wrong on our side. Refresh to try again, or start from the home page."
	/>
{/if}
