/**
 * WindowsPage - Page Object for https://the-internet.herokuapp.com/windows
 * Demonstrates: click -> new tab opens -> switch context -> validate -> return.
 */
class WindowsPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'Opening a new window' });
    this.newWindowLink = page.getByRole('link', { name: 'Click Here' });
  }

  async goto() {
    await this.page.goto('/windows');
  }

  /**
   * Clicks the link that opens a new tab/window and returns the new Page
   * object (Playwright's "popup"), already waited-for.
   */
  async openNewWindow() {
    const [popup] = await Promise.all([
      this.page.waitForEvent('popup'),
      this.newWindowLink.click(),
    ]);
    await popup.waitForLoadState();
    return popup;
  }
}

module.exports = { WindowsPage };
