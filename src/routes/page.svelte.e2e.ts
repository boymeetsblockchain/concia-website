import { expect, test } from '@playwright/test';

test('the hero chat and the booked nights move together', async ({ page }) => {
	const errors: string[] = [];
	page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
	page.on('pageerror', (error) => errors.push(error.message));
	await page.goto('/');

	const button = (name: string) => page.getByRole('button', { name, exact: true });
	const hero = page.getByRole('region', { name: 'Every guest answered.' });
	const paidMessage = hero.getByRole('listitem').filter({ hasText: 'Payment received.' });
	const linkMessage = hero.getByRole('listitem').filter({ hasText: 'secure payment link' });

	await expect(button('Paid')).toHaveAttribute('aria-pressed', 'true');
	await expect(paidMessage).toBeVisible();

	await button('Dates held').focus();
	await page.keyboard.press('Enter');
	await expect(button('Dates held')).toHaveAttribute('aria-pressed', 'true');
	await expect(button('Paid')).toHaveAttribute('aria-pressed', 'false');
	await expect(paidMessage).toBeHidden();
	await expect(linkMessage).toBeVisible();
	await expect(hero.getByText('Until 11:14pm', { exact: true })).toBeVisible();
	await expect(page.getByRole('status')).toContainText('2-bed: Held for 30 min');

	await button('Guest asks').click();
	await expect(linkMessage).toBeHidden();
	await expect(page.getByRole('status')).toContainText('2-bed: Free');
	expect(errors).toEqual([]);
});

for (const path of ['/', '/privacy', '/404']) {
	for (const width of [320, 375, 768, 1024, 1280]) {
		test(`nothing scrolls sideways on ${path} at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 800 });
			await page.goto(path);
			const overflow = await page.evaluate(
				() => document.documentElement.scrollWidth - document.documentElement.clientWidth
			);
			expect(overflow).toBe(0);
		});
	}
}

test('a question opens and closes from the keyboard', async ({ page }) => {
	await page.goto('/');
	const answer = page.getByText('Straight to your own Paystack account.');
	await expect(answer).toBeHidden();
	await page.locator('summary', { hasText: 'Where does the money go?' }).focus();
	await page.keyboard.press('Enter');
	await expect(answer).toBeVisible();
	await page.keyboard.press('Enter');
	await expect(answer).toBeHidden();
});

test('header links work from the privacy page', async ({ page }) => {
	await page.goto('/');
	await page.getByRole('link', { name: 'Privacy' }).click();
	await expect(page.getByRole('heading', { level: 1, name: 'Privacy' })).toBeVisible();
	await page.getByRole('link', { name: 'House rules' }).click();
	await expect(page.getByRole('heading', { level: 2, name: 'House rules' })).toBeInViewport();
});

test('headings never skip a level', async ({ page }) => {
	await page.goto('/');
	const levels = await page
		.locator('h1, h2, h3, h4')
		.evaluateAll((all) => all.map((heading) => Number(heading.tagName[1])));
	expect(levels.filter((level) => level === 1)).toHaveLength(1);
	levels.forEach((level, i) => expect(level - (levels[i - 1] ?? 0)).toBeLessThanOrEqual(1));
});

test('a laptop window shows the demo button and the booked nights without scrolling', async ({
	page
}) => {
	await page.setViewportSize({ width: 1536, height: 696 });
	await page.goto('/');
	const hero = page.getByRole('region', { name: 'Every guest answered.' });
	await expect(hero.getByRole('link', { name: 'Book a demo' })).toBeInViewport({ ratio: 1 });
	await expect(hero.getByText('₦180,000', { exact: true })).toBeInViewport({ ratio: 1 });
});

test('the first phone screen has the tagline, the description and the demo button', async ({
	page
}) => {
	await page.setViewportSize({ width: 375, height: 667 });
	await page.goto('/');
	const hero = page.getByRole('region', { name: 'Every guest answered.' });
	await expect(hero.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 });
	await expect(hero.getByText('Concia is the AI front desk')).toBeInViewport({ ratio: 1 });
	await expect(hero.getByRole('link', { name: 'Book a demo' })).toBeInViewport({ ratio: 1 });
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the chat is readable and the dead buttons are gone', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByText('₦180,000 for 2 nights')).toBeVisible();
		await expect(page.getByText('Payment received.')).toBeVisible();
		await expect(page.getByRole('button')).toHaveCount(0);
	});
});

test('every demo button opens WhatsApp, and the footer has the contact details', async ({
	page
}) => {
	await page.goto('/');
	const demos = page.getByRole('link', { name: 'Book a demo' });
	await expect(demos).toHaveCount(3);
	for (const demo of await demos.all()) {
		await expect(demo).toHaveAttribute('href', /^https:\/\/wa\.me\/2348141889944\?text=Hi/);
	}
	const footer = page.getByRole('contentinfo');
	await expect(footer.getByRole('link', { name: '+234 814 188 9944' })).toBeVisible();
	await expect(footer.getByRole('link', { name: 'contact@concia.com' })).toHaveAttribute(
		'href',
		'mailto:contact@concia.com'
	);
	await expect(page.getByText('to be added')).toHaveCount(0);
});

test('the not found page leads back home', async ({ page }) => {
	await page.goto('/404');
	await expect(page.getByRole('heading', { level: 1 })).toHaveText('This page doesn’t exist.');
	await page.getByRole('link', { name: 'Go to the home page' }).click();
	await expect(page.getByRole('heading', { level: 1 })).toContainText('Every guest answered.');
});
