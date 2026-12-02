import { test as base, expect, Page } from '@playwright/test';
import { BasePage } from '../pages/BasePage';
import { DashboardPage } from '../pages/DashboardPage';
import { NewTranslationPage } from '../pages/NewTranslationPage';
import { ProfilePage } from '../pages/ProfilePage';
import { SettingsPage } from '../pages/SettingsPage';
import { TranslationsPage } from '../pages/TranslationsPage';

type PageFixtures = {
  dashboardPage: DashboardPage;
  newTranslationPage: NewTranslationPage;
  profilePage: ProfilePage;
  settingsPage: SettingsPage;
  translationsPage: TranslationsPage;
};

/**
 * Builds a fixture that creates a page object and opens it before the test.
 * Adding a new page = one line below (Open/Closed principle).
 */
function openedPage<T extends BasePage>(PageClass: new (page: Page) => T) {
  return async ({ page }: { page: Page }, use: (pageObject: T) => Promise<void>) => {
    const pageObject = new PageClass(page);
    await pageObject.open();
    await use(pageObject);
  };
}

export const test = base.extend<PageFixtures>({
  dashboardPage: openedPage(DashboardPage),
  newTranslationPage: openedPage(NewTranslationPage),
  profilePage: openedPage(ProfilePage),
  settingsPage: openedPage(SettingsPage),
  translationsPage: openedPage(TranslationsPage),
});

export { expect };
