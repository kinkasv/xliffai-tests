import { test, expect } from '../fixtures/fixtures';
import { TranslationsPage } from '../pages/TranslationsPage';

test.describe('Account', () => {
  test('Settings shows email, plan and API key controls', async ({ settingsPage }) => {
    await expect(settingsPage.emailInput, 'user email').toHaveValue(/@/);
    await expect(settingsPage.languageSelect).toBeVisible();
    await expect(settingsPage.currentPlan, 'current plan with price').toBeVisible();
    // Visibility only — clicking would invalidate the real API key
    await expect(settingsPage.regenerateApiKeyButton).toBeVisible();
  });

  test('Profile shows an active subscription', async ({ profilePage }) => {
    await expect(profilePage.subscriptionStatus, 'subscription status').toHaveText(/active/i);
  });

  test('word limit is consistent between Profile and Translations', async ({ profilePage, page }) => {
    const profileLimit = await test.step('Read the limit on Profile', async () => {
      return profilePage.getMonthlyWordLimit();
    });

    const usage = await test.step('Read the limit on Translations', async () => {
      const translationsPage = new TranslationsPage(page);
      await translationsPage.open();
      return translationsPage.getWordUsage();
    });

    expect(usage.limit, 'limits must match').toBe(profileLimit);
  });

  test('Dashboard exports CSV and PDF', async ({ dashboardPage }) => {
    const request = dashboardPage.page.request;

    await test.step('CSV export', async () => {
      const response = await request.get('/dashboard.csv');
      expect(response.status(), 'CSV status').toBe(200);
      expect(response.headers()['content-type'], 'content type').toContain('csv');
    });

    await test.step('PDF export', async () => {
      const response = await request.get('/dashboard.pdf');
      expect(response.status(), 'PDF status').toBe(200);
      expect(response.headers()['content-type'], 'content type').toContain('pdf');
    });
  });
});
