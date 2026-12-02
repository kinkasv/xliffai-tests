import { test, expect } from '../fixtures/fixtures';
import { LANGUAGES } from '../test-data/languages';

test.describe('New translation form', () => {
  test('form renders with expected fields and defaults', async ({ newTranslationPage }) => {
    await expect(newTranslationPage.titleInput).toBeVisible();
    await expect(newTranslationPage.submitButton).toBeVisible();
    await expect(newTranslationPage.aiModel, 'default AI model').toHaveValue('claude');
    await expect(newTranslationPage.fileInput, 'accepts XLIFF formats only').toHaveAttribute('accept', /xliff/i);
    await expect(newTranslationPage.form).toContainText(/up to 10MB/i);
  });

  test('choosing a target language updates the hidden field', async ({ newTranslationPage }) => {
    await newTranslationPage.selectTargetLanguage(LANGUAGES.UKRAINIAN);
    await expect(newTranslationPage.toLanguageId).toHaveValue(String(LANGUAGES.UKRAINIAN));
  });

  test('.txt file is rejected and no translation is created', async ({ newTranslationPage, page }) => {
    await newTranslationPage.uploadFile('notes.txt', 'just some plain text', 'text/plain');
    await newTranslationPage.submitButton.click();

    await expect(page, 'stays on the form').toHaveURL(/\/translations\/new/);
    await expect(page.getByText(/must be an XLIFF/i), 'invalid format message').toBeVisible();
  });
});
