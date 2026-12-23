/**
 * FramesPage - Page Object for https://the-internet.herokuapp.com/iframe
 * A TinyMCE rich-text editor lives inside an <iframe id="mce_0_ifr">.
 * Playwright's `page.frameLocator()` is the modern way to reach into it -
 * no manual `switchTo`/`contentFrame()` bookkeeping needed.
 */
class FramesPage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByRole('heading', { name: 'An iFrame containing the TinyMCE editor' });

    this.editorFrame = page.frameLocator('#mce_0_ifr');
    this.editorBody = this.editorFrame.locator('#tinymce');
  }

  async goto() {
    await this.page.goto('/iframe');
  }

  async clearAndTypeInEditor(text) {
    await this.editorBody.click();
    await this.editorBody.fill(''); // clear existing default text
    await this.editorBody.fill(text);
  }

  async getEditorText() {
    return this.editorBody.textContent();
  }
}

module.exports = { FramesPage };
