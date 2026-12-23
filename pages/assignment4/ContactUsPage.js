/**
 * ContactUsPage - Page Object for https://automationexercise.com/contact_us
 *
 * Important: submitting this form triggers a native browser `window.confirm`
 * dialog ("Press OK to proceed!"). The dialog handler MUST be registered
 * BEFORE the click that opens it, or Playwright will hang waiting on it.
 */
class ContactUsPage {
  constructor(page) {
    this.page = page;

    this.getInTouchHeading = page.getByRole('heading', { name: 'Get In Touch' });

    this.nameInput = page.locator('input[data-qa="name"]');
    this.emailInput = page.locator('input[data-qa="email"]');
    this.subjectInput = page.locator('input[data-qa="subject"]');
    this.messageTextarea = page.locator('textarea[data-qa="message"]');
    this.fileUploadInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('input[data-qa="submit-button"]');

    this.successMessage = page.locator('.status.alert-success');
    this.homeButton = page.getByRole('link', { name: /Home/ }).last();
  }

  async goto() {
    await this.page.goto('/contact_us');
  }

  async fillForm({ name, email, subject, message }) {
    if (name !== undefined) await this.nameInput.fill(name);
    if (email !== undefined) await this.emailInput.fill(email);
    if (subject !== undefined) await this.subjectInput.fill(subject);
    if (message !== undefined) await this.messageTextarea.fill(message);
  }

  async uploadFile(filePath) {
    await this.fileUploadInput.setInputFiles(filePath);
  }

  /**
   * Clicks Submit and accepts the native confirm() dialog that this site pops up.
   */
  async submitAndAcceptDialog() {
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.submitButton.click();
  }

  /**
   * Clicks Submit but DISMISSES the dialog (used to prove the confirm gate
   * actually blocks submission, for negative-path documentation).
   */
  async submitAndDismissDialog() {
    this.page.once('dialog', (dialog) => dialog.dismiss());
    await this.submitButton.click();
  }

  async isRequiredFieldInvalid(locator) {
    return locator.evaluate((el) => !el.checkValidity());
  }
}

module.exports = { ContactUsPage };
