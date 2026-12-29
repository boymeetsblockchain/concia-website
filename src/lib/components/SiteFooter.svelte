<script lang="ts">
	import { resolve } from '$app/paths';
	import { demoHref, site } from '#lib/site.ts';
</script>

<footer id="contact" class="on-dark bg-ink text-white">
	<div class="frame grid-swiss gap-y-8 py-16 md:py-28">
		<h2 class="title-section lg:col-span-4">Talk to us</h2>
		<div class="lg:col-span-8">
			{#if site.whatsapp}
				<a
					href={demoHref}
					class="inline-flex min-h-11 items-center text-xl font-semibold underline"
				>
					WhatsApp {site.whatsappDisplay}
				</a>
			{:else}
				<p class="inline-block border border-dashed border-white p-6 text-xl font-medium">
					WhatsApp number to be added
				</p>
			{/if}
			{#if site.email}
				<p class="mt-2">
					<a
						href="mailto:{site.email}"
						class="inline-flex min-h-11 items-center text-xl font-semibold underline"
					>
						{site.email}
					</a>
				</p>
			{/if}
			<p class="mt-12">
				<a
					href={resolve('/privacy')}
					class="inline-flex min-h-11 items-center underline underline-offset-4"
				>
					Privacy
				</a>
			</p>
			<p class="mt-2 text-sm">Concia is not affiliated with or endorsed by WhatsApp or Meta.</p>
		</div>
	</div>
</footer>
