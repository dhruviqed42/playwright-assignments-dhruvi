/**
 * DynamicControlsPage - Page Object for
 * https://the-internet.herokuapp.com/dynamic_controls
 *
 * Used for the "action only becomes available after the checkbox" edge case:
 * unchecking the "Enable" checkbox triggers an AJAX call that toggles the
 * text input between disabled/enabled after a short delay - a real-world
 * stand-in for "button enabled only after checkbox".
 */
class DynamicControlsPage {
  constructor(page) {
    this.page = page;
    this.checkbox = page.locator('#checkbox input[type="checkbox"]');
    this.enableButton = page.getByRole('button', { name: 'Enable' });
    this.disableButton = page.getByRole('button', { name: 'Disable' });
    this.gatedInput = page.locator('#input-example input[type="text"]');
    this.loadingIndicator = page.locator('#loading');

    // Checkbox section: "Remove"/"Add" fully removes/re-adds the checkbox
    // element from the DOM - a true visible/hidden case (reused by Assignment 6).
    this.checkboxContainer = page.locator('#checkbox');
    this.removeAddButton = page.getByRole('button', { name: /Remove|Add/ });
  }

  async goto() {
    await this.page.goto('/dynamic_controls');
  }

  async clickEnable() {
    await this.enableButton.click();
  }

  async clickDisable() {
    await this.disableButton.click();
  }

  /**
   * No hard waits: waits for the loading spinner to disappear, then for the
   * input's real disabled/enabled state via Playwright's built-in matcher.
   */
  async waitForSpinnerToFinish() {
    await this.loadingIndicator.waitFor({ state: 'hidden' });
  }

  /**
   * Clicks the Remove/Add toggle button and waits for the request to finish,
   * so callers can assert on the checkbox's visible/hidden state right after.
   */
  async clickRemoveOrAdd() {
    await this.removeAddButton.click();
    await this.waitForSpinnerToFinish();
  }
}

module.exports = { DynamicControlsPage };
