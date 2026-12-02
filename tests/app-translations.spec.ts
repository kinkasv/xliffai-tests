import { test, expect } from '../fixtures/fixtures';

test.describe('Translations list', () => {
  test('filter with no matches shows the empty state', async ({ translationsPage }) => {
    // Don't rely on the account being empty — create an empty result set ourselves
    await translationsPage.searchByName('zzqa-nonexistent-xyz');
    await expect(translationsPage.emptyState).toBeVisible();
  });

  test('search filter is reflected in the URL', async ({ translationsPage, page }) => {
    await translationsPage.searchByName('qa-nonexistent');
    await expect(page).toHaveURL(/search=qa-nonexistent/);
  });

  test('word usage counter is visible', { tag: '@smoke' }, async ({ translationsPage }) => {
    await expect(translationsPage.usageText).toBeVisible();
  });

  test('word usage counter follows business rules', async ({ translationsPage }) => {
    const usage = await test.step('Read the word usage counter', async () => {
      return translationsPage.getWordUsage();
    });

    await test.step('Limit is positive and usage does not exceed it', async () => {
      expect(usage.limit, 'monthly limit').toBeGreaterThan(0);
      expect(usage.used, 'used words <= limit').toBeLessThanOrEqual(usage.limit);
    });
  });

  test.fixme('filter by status', async () => {
    // Status options only appear once the account has translations.
    // Blocked until the end-to-end translation flow works (see BUG-1).
  });
});
