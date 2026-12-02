import { test, expect } from '@playwright/test';
import { PUBLIC_PAGES } from '../test-data/routes';
import { getSitemapUrls } from '../utils/sitemap';

test.describe('Public pages', () => {
  for (const path of PUBLIC_PAGES) {
    test(`${path} loads`, { tag: '@smoke' }, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status(), 'HTTP status').toBe(200);
      await expect(page).toHaveTitle(/Xliff/i);
      await expect(page.locator('h1').first()).toBeVisible();
    });
  }

  test('login page offers Google sign-in', async ({ page }) => {
    const response = await page.goto('/login');
    expect(response?.status(), 'HTTP status').toBe(200);
    await expect(page.getByText('Continue with Google')).toBeVisible();
  });

  test('sitemap.xml has no duplicate URLs', async ({ request }) => {
    const urls = await getSitemapUrls(request);
    const duplicates = [...new Set(urls.filter((url, index) => urls.indexOf(url) !== index))];
    expect(duplicates, 'duplicate URLs in sitemap').toEqual([]);
  });
});
