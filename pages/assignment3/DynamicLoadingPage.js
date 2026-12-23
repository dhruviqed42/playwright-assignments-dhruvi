/**
 * DynamicLoadingPage - Page Object for
 * https://the-internet.herokuapp.com/dynamic_loading/2
 *
 * Example 2 on this page renders the "Hello World!" element into the DOM
 * only after the loading spinner finishes (simulating a dropdown/content
 * block that "loads after a delay"). We deliberately avoid page.waitForTimeout
 * and instead rely on Playwright's auto-waiting `expect(...).toBeVisible()`,
 * which polls until the real condition is true - this is the edge-case fix
 * called out in the assignment ("Refactor: remove hard waits").
 */
class DynamicLoadingPage {
  constructor(page) {
    this.page = page;
    this.startButton = page.getByRole('button', { name: 'Start' });
    this.loadingIndicator = page.locator('#loading');
    this.loadedText = page.locator('#finish h4');
  }

  async goto() {
    await this.page.goto('/dynamic_loading/2');
  }

  async clickStart() {
    await this.startButton.click();
  }

  /**
   * Waits for the delayed content to actually appear - no arbitrary sleep.
   */
  async waitForContentToLoad() {
    await this.loadedText.waitFor({ state: 'visible' });
  }
}

module.exports = { DynamicLoadingPage };
