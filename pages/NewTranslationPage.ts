import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class NewTranslationPage extends BasePage {
  readonly path = '/translations/new';
  readonly form: Locator;
  readonly titleInput: Locator;
  readonly fileInput: Locator;
  readonly aiModel: Locator;
  readonly fromLanguageId: Locator;
  readonly toLanguageId: Locator;
  readonly toDropdownButton: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.form = page.locator('#translation_form');
    this.titleInput = this.form.locator('input[name="translation[title]"]');
    this.fileInput = this.form.locator('#file-input');
    this.aiModel = this.form.locator('input[name="translation[ai_model]"]');
    this.fromLanguageId = this.form.locator('input[name="translation[from_language_id]"]');
    this.toLanguageId = this.form.locator('input[name="translation[to_language_id]"]');
    this.toDropdownButton = this.form.locator('#dropdown-button-to');
    this.submitButton = this.form.locator('input[type="submit"]');
  }

  /** Attaches a file created in memory — nothing is written to disk. */
  async uploadFile(name: string, content: string, mimeType = 'application/xml'): Promise<void> {
    await this.fileInput.setInputFiles({ name, mimeType, buffer: Buffer.from(content) });
  }

  async selectTargetLanguage(languageId: number): Promise<void> {
    await this.toDropdownButton.click();
    // Language buttons exist in both the "From" and "To" lists; "To" comes second.
    await this.form.locator(`button[data-language-id="${languageId}"]`).last().click();
  }
}
