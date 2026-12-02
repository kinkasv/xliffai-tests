import { test, expect } from '../fixtures/fixtures';
import { LANGUAGES } from '../test-data/languages';
import { BROKEN_XLIFF, VALID_XLIFF } from '../test-data/xliff';

/**
 * Regression tests for known server-side validation bugs.
 * Marked `fixme` until the fixes ship — then remove `.fixme` and they become regular checks.
 */
test.describe('Server-side validation', () => {
  // BUG-3: same source and target language returns HTTP 500
  test.fixme('same source and target language shows an error, not 500', async ({ newTranslationPage, page }) => {
    await newTranslationPage.uploadFile('same-language.xliff', VALID_XLIFF);
    await newTranslationPage.selectTargetLanguage(LANGUAGES.ENGLISH_UK); // same as the default "From"
    await newTranslationPage.submitButton.click();
    await expect(page.locator('body')).not.toContainText('something went wrong');
  });

  // BUG-4: malformed XLIFF returns HTTP 500
  test.fixme('malformed XLIFF shows an error, not 500', async ({ newTranslationPage, page }) => {
    await newTranslationPage.uploadFile('broken.xliff', BROKEN_XLIFF);
    await newTranslationPage.selectTargetLanguage(LANGUAGES.UKRAINIAN);
    await newTranslationPage.submitButton.click();
    await expect(page.locator('body')).not.toContainText('something went wrong');
  });
});
