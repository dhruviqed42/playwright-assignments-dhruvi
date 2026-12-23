const { test, expect } = require('@playwright/test');
const { DynamicLoadingPage } = require('../../pages/assignment3/DynamicLoadingPage');
const { DynamicControlsPage } = require('../../pages/assignment3/DynamicControlsPage');

/**
 * ============================================================================
 * ASSIGNMENT 3 - Edge Case Scenarios + Refactor
 * Site under test: https://the-internet.herokuapp.com
 * ============================================================================
 * REFACTOR NOTES (applied directly in these tests, not as a separate pass):
 *   1. Locators use getByRole where the element has an accessible role,
 *      falling back to scoped CSS ids only where the site has no role/label.
 *   2. No `page.waitForTimeout()` hard waits anywhere in this file - every
 *      wait is a real condition (`waitFor`, or an auto-retrying `expect`).
 *   3. Shared "wait for spinner, then assert" logic lives once in the page
 *      object instead of being duplicated across tests (removes duplication).
 */

test.describe('Assignment 3 / Edge Case: content loads after a delay', () => {
  test('[Positive] Content that loads after a delay eventually becomes visible', async ({ page }) => {
    const dynamicLoading = new DynamicLoadingPage(page);
    await dynamicLoading.goto();

    await dynamicLoading.clickStart();

    // Real wait on the actual condition, not a fixed sleep
    await expect(dynamicLoading.loadedText).toBeVisible();
    await expect(dynamicLoading.loadedText).toHaveText('Hello World!');
  });

  test('[Negative] Content is not visible before Start is clicked', async ({ page }) => {
    const dynamicLoading = new DynamicLoadingPage(page);
    await dynamicLoading.goto();

    await expect(dynamicLoading.loadedText).toHaveCount(0);
  });
});

test.describe('Assignment 3 / Edge Case: control gated by a checkbox', () => {
  test.beforeEach(async ({ page }) => {
    const dynamicControls = new DynamicControlsPage(page);
    await dynamicControls.goto();
  });

  test('[Positive] Input becomes enabled only after clicking Enable (checkbox flow)', async ({ page }) => {
    const dynamicControls = new DynamicControlsPage(page);

    // Before enabling, the input is disabled
    await expect(dynamicControls.gatedInput).toBeDisabled();

    await dynamicControls.clickEnable();
    await dynamicControls.waitForSpinnerToFinish();

    await expect(dynamicControls.gatedInput).toBeEnabled();
    await expect(dynamicControls.gatedInput).toBeVisible();
  });

  test('[Negative] Input remains disabled while the enable request is still loading', async ({ page }) => {
    const dynamicControls = new DynamicControlsPage(page);

    await dynamicControls.clickEnable();
    // Immediately after the click, before the spinner finishes, it must still be disabled
    await expect(dynamicControls.gatedInput).toBeDisabled();

    await dynamicControls.waitForSpinnerToFinish();
    await expect(dynamicControls.gatedInput).toBeEnabled();
  });
});
