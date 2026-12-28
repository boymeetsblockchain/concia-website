import { defineConfig } from '@playwright/test';

export default defineConfig({
	fullyParallel: true,
	webServer: {
		command: 'npm run build && npm run preview',
		port: 4173,
		// Reuses a preview you already have open, which must be of a fresh build.
		reuseExistingServer: !process.env.CI
	},
	testMatch: '**/*.e2e.{ts,js}'
});
