/**
 * AlertsPage - Page Object for https://the-internet.herokuapp.com/javascript_alerts
 * Native alert()/confirm()/prompt() dialogs must be handled via the page's
 * 'dialog' event, registered BEFORE the click that triggers them.
 */
class AlertsPage {
  constructor(page) {
    this.page = page;
    this.jsAlertButton = page.getByRole('button', { name: 'Click for JS Alert' });
    this.jsConfirmButton = page.getByRole('button', { name: 'Click for JS Confirm' });
    this.jsPromptButton = page.getByRole('button', { name: 'Click for JS Prompt' });
    this.result = page.locator('#result');
  }

  async goto() {
    await this.page.goto('/javascript_alerts');
  }

  async triggerAlertAndAccept() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.jsAlertButton.click();
    const dialog = await dialogPromise;
    const message = dialog.message();
    await dialog.accept();
    return message;
  }

  async triggerConfirmAndAccept() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.jsConfirmButton.click();
    const dialog = await dialogPromise;
    await dialog.accept();
  }

  async triggerConfirmAndDismiss() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.jsConfirmButton.click();
    const dialog = await dialogPromise;
    await dialog.dismiss();
  }

  async triggerPromptAndAcceptWithText(text) {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.jsPromptButton.click();
    const dialog = await dialogPromise;
    await dialog.accept(text);
  }

  async triggerPromptAndDismiss() {
    const dialogPromise = this.page.waitForEvent('dialog');
    await this.jsPromptButton.click();
    const dialog = await dialogPromise;
    await dialog.dismiss();
  }
}

module.exports = { AlertsPage };
