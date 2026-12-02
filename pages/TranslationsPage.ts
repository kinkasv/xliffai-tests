import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { parseNumber } from '../utils/numbers';

export interface WordUsage {
  used: number;
  limit: number;
}

export class TranslationsPage extends BasePage {
  readonly path = '/translations';
  readonly searchInput: Locator;
  readonly statusSelect: Locator;
  readonly applyFiltersButton: Locator;
  readonly emptyState: Locator;
  readonly usageText: Locator;

  constructor(page: Page) {
    super(page);
    this.searchInput = page.locator('input[name="search"]');
    this.statusSelect = page.locator('select[name="status"]');
    this.applyFiltersButton = page.getByRole('button', { name: 'Apply Filters' });
    this.emptyState = page.getByText('No translations yet');
    this.usageText = page.getByText(/of [\d,]+ words translated/);
  }

  async searchByName(name: string): Promise<void> {
    await this.searchInput.fill(name);
    await this.applyFiltersButton.click();
  }

  async filterByStatusIndex(index: number): Promise<void> {
    await this.statusSelect.selectOption({ index });
    await this.applyFiltersButton.click();
  }

  /** Parses "1,234 of 5,000 words translated" into numbers. */
  async getWordUsage(): Promise<WordUsage> {
    const text = (await this.usageText.textContent()) ?? '';
    const match = text.match(/([\d,]+)\s+of\s+([\d,]+)/);
    if (!match) throw new Error(`Word usage counter not found in: "${text}"`);
    return { used: parseNumber(match[1]), limit: parseNumber(match[2]) };
  }
}
