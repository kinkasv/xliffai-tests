import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SettingsPage extends BasePage {
  readonly path = '/settings';
  readonly emailInput: Locator;
  readonly languageSelect: Locator;
  readonly currentPlan: Locator;
  /** ⚠️ Destructive: invalidates the user's API key. Assert visibility only — never click. */
  readonly regenerateApiKeyButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('input[name="user[email]"]');
    this.languageSelect = page.locator('select[name="user[preferred_language]"]');
    this.currentPlan = page.getByText(/- \$[\d.]+\/month/);
    this.regenerateApiKeyButton = page.getByRole('button', { name: 'Regenerate' });
  }
}
