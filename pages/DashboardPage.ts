import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly path = '/dashboard';
  readonly totalLabel: Locator;

  constructor(page: Page) {
    super(page);
    this.totalLabel = page.getByText('Total');
  }
}
