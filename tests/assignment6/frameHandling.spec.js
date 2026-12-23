const { test, expect } = require('@playwright/test');
const { FramesPage } = require('../../pages/assignment6/FramesPage');

/**
 * ============================================================================
 * ASSIGNMENT 6 - Scenario 2: Frame Handling
 * Site under test: https://the-internet.herokuapp.com/iframe
 * ============================================================================
 */
test.describe('Assignment 6 / Frame Handling', () => {
  test.beforeEach(async ({ page }) => {
    const frames = new FramesPage(page);
    await frames.goto();
    await expect(frames.heading).toBeVisible();
  });

  test('[Positive] Switch into the iframe, type text, and validate the content lands inside it', async ({ page }) => {
    const frames = new FramesPage(page);

    await frames.clearAndTypeInEditor('Automated via Playwright frameLocator');

    await expect(frames.editorBody).toHaveText('Automated via Playwright frameLocator');
  });

  test('[Negative] Typed text inside the iframe is not present on the outer page', async ({ page }) => {
    const frames = new FramesPage(page);
    const uniqueText = 'unique-frame-only-text-12345';

    await frames.clearAndTypeInEditor(uniqueText);

    // The text lives inside the iframe document, so a search on the top-level
    // page body (outside the frame) must not find it.
    const bodyOutsideFrame = page.locator('body');
    await expect(bodyOutsideFrame).not.toContainText(uniqueText);
    await expect(frames.editorBody).toContainText(uniqueText);
  });
});
