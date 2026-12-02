import { test, expect } from '@playwright/test';
import { SEO_PAGES } from '../test-data/routes';

test.describe('SEO basics', () => {
  for (const path of SEO_PAGES) {
    test(`${path} has title, meta description and canonical`, async ({ page }) => {
      await page.goto(path);
      await expect(page).toHaveTitle(/.+/);
      await expect(page.locator('meta[name="description"]'), 'meta description').toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]'), 'canonical link').toHaveCount(1);
    });
  }
});
