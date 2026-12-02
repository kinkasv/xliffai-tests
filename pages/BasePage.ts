import { Page } from '@playwright/test';

/**
 * Common parent for every page object.
 * Each child only declares its own `path` and locators.
 */
export abstract class BasePage {
  readonly page: Page;

  abstract readonly path: string;

  constructor(page: Page) {
    this.page = page;
  }

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }
}
