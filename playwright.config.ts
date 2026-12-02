import { defineConfig, devices } from '@playwright/test';

const isCI = !!process.env.CI;

/**
 * Locally the suite runs on the system Google Chrome (`channel: 'chrome'`):
 * the bundled Chromium is not supported on older macOS versions.
 * In CI the bundled Chromium is used.
 */
const browser = isCI ? devices['Desktop Chrome'] : { ...devices['Desktop Chrome'], channel: 'chrome' };

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 1,
  workers: isCI ? 2 : undefined,
  reporter: isCI ? [['list'], ['html', { open: 'never' }]] : [['list'], ['html']],

  use: {
    baseURL: process.env.BASE_URL ?? 'https://xliffai.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      // No login required — safe to run anywhere, including CI
      name: 'public',
      testMatch: /public-.*\.spec\.ts/,
      use: browser,
    },
    {
      // Requires a saved session: run `npm run auth:save` first
      name: 'app',
      testMatch: /app-.*\.spec\.ts/,
      use: { ...browser, storageState: '.auth/user.json' },
    },
  ],
});
