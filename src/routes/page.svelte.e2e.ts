import { expect, test } from '@playwright/test';

test('the hero chat and the room panel move together', async ({ page }) => {
	const errors: string[] = [];
	page.on('console', (message) => message.type() === 'error' && errors.push(message.text()));
	page.on('pageerror', (error) => errors.push(error.message));
	await page.goto('/');

	const button = (name: string) => page.getByRole('button', { name, exact: true });
	const paidMessage = page.getByRole('listitem').filter({ hasText: 'Payment received.' });
	const linkMessage = page.getByRole('listitem').filter({ hasText: 'secure payment link' });

	await expect(button('Dates held')).toHaveAttribute('aria-pressed', 'true');
	await expect(page.getByText('Held for 30 min', { exact: true })).toBeVisible();
	await expect(paidMessage).toBeHidden();

	await button('Paid').focus();
	await page.keyboard.press('Enter');
	await expect(button('Paid')).toHaveAttribute('aria-pressed', 'true');
	await expect(button('Dates held')).toHaveAttribute('aria-pressed', 'false');
	await expect(paidMessage).toBeVisible();
	await expect(page.getByRole('status')).toContainText('2-bed: Paid');

	await button('Guest asks').click();
	await expect(linkMessage).toBeHidden();
	await expect(page.getByRole('status')).toContainText('2-bed: Free');
	expect(errors).toEqual([]);
});

for (const width of [320, 375, 768, 1280]) {
	test(`nothing scrolls sideways at ${width}px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 800 });
		await page.goto('/');
		const overflow = await page.evaluate(
			() => document.documentElement.scrollWidth - document.documentElement.clientWidth
		);
		expect(overflow).toBe(0);
	});
}

test('the first phone screen has the tagline, the description and the demo button', async ({
	page
}) => {
	await page.setViewportSize({ width: 375, height: 667 });
	await page.goto('/');
	const main = page.getByRole('main');
	await expect(main.getByRole('heading', { level: 1 })).toBeInViewport({ ratio: 1 });
	await expect(main.getByText('Concia is the AI front desk')).toBeInViewport({ ratio: 1 });
	await expect(main.getByRole('link', { name: 'Book a demo' })).toBeInViewport({ ratio: 1 });
});

test.describe('without JavaScript', () => {
	test.use({ javaScriptEnabled: false });

	test('the chat is readable and the dead buttons are gone', async ({ page }) => {
		await page.goto('/');
		await expect(page.getByText('₦180,000 for 2 nights')).toBeVisible();
		await expect(page.getByText('Held for 30 min', { exact: true })).toBeVisible();
		await expect(page.getByRole('button')).toHaveCount(0);
	});
});
