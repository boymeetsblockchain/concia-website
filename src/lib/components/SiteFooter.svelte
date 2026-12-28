<script lang="ts">
	import { demoHref, site } from '#lib/site.ts';
</script>

<footer id="contact" class="on-ink bg-ink text-white">
	<div class="mx-auto max-w-6xl px-5 py-16">
		<h2 class="title-section">Talk to us</h2>
		{#if site.whatsapp}
			<a href={demoHref} class="mt-6 inline-flex min-h-11 items-center text-xl font-bold underline">
				Message us on WhatsApp
			</a>
		{:else}
			<p
				class="mt-6 inline-block rounded border-3 border-dashed border-white p-6 text-xl font-bold"
			>
				WhatsApp number to be added
			</p>
		{/if}
		{#if site.email}
			<p class="mt-4">
				<a href="mailto:{site.email}" class="inline-flex min-h-11 items-center underline">
					{site.email}
				</a>
			</p>
		{/if}
		<p class="mt-10 text-sm">Concia is not affiliated with or endorsed by WhatsApp or Meta.</p>
	</div>
</footer>
