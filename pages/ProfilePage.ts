import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { parseNumber } from '../utils/numbers';

export class ProfilePage extends BasePage {
  readonly path = '/profile';
  readonly body: Locator;
  readonly subscriptionStatus: Locator;

  constructor(page: Page) {
    super(page);
    this.body = page.locator('body');
    // The value sits in the <p> right after its label
    this.subscriptionStatus = page
      .getByText('Subscription Status', { exact: true })
      .locator('xpath=following-sibling::p');
  }

  async getMonthlyWordLimit(): Promise<number> {
    const text = (await this.body.innerText()).replace(/\s+/g, ' ');
    const match = text.match(/Monthly Word Limit ([\d,]+)/);
    if (!match) throw new Error('Monthly word limit not found on the Profile page');
    return parseNumber(match[1]);
  }
}
