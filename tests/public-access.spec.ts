import { test, expect } from '@playwright/test';
import { PRIVATE_PAGES } from '../test-data/routes';

test.describe('Access control for anonymous users', () => {
  for (const path of PRIVATE_PAGES) {
    test(`${path} redirects to login`, async ({ page }) => {
      await page.goto(path);
      await expect(page, 'redirected away from the private page').not.toHaveURL(new RegExp(`${path}$`));
      await expect(page.getByText('Continue with Google'), 'login screen is shown').toBeVisible();
    });
  }
});
