import { test, expect } from '../fixtures/fixtures';

test.describe('Smoke: authenticated session', () => {
  test('dashboard opens without a login redirect', { tag: '@smoke' }, async ({ dashboardPage, page }) => {
    await expect(page).toHaveURL(/\/dashboard/);
    await expect(dashboardPage.totalLabel.first()).toBeVisible();
    await expect(page.getByText('Continue with Google'), 'login screen is not shown').toHaveCount(0);
  });
});