/**
 * DynamicLoadingPage – Page Object for
 * https://the-internet.herokuapp.com/dynamic_loading/1  (Example 1)
 * https://the-internet.herokuapp.com/dynamic_loading/2  (Example 2)
 */
class DynamicLoadingPage {
  constructor(page) {
    this.page = page;

    this.exampleHeading = page.locator('h4').first();
    this.startButton    = page.locator('#start button');
    this.loadingBar     = page.locator('#loading');
    this.finishSection  = page.locator('#finish');
    this.finishHeading  = page.locator('#finish h4');
  }

  async gotoExample(exampleNumber = 1) {
    await this.page.goto(`/dynamic_loading/${exampleNumber}`);
  }

  async clickStart() {
    await this.startButton.click();
  }

  /**
   * Waits for loading to complete and the finish element to become visible.
   * Timeout is generous (15 s) because the demo server can be slow.
   */
  async waitForFinish(timeout = 15000) {
    await this.finishSection.waitFor({ state: 'visible', timeout });
  }
}

module.exports = { DynamicLoadingPage };
