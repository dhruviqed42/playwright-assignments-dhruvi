const { test, expect } = require('@playwright/test');
const { DynamicControlsPage } = require('../../pages/assignment3/DynamicControlsPage');

/**
 * ============================================================================
 * ASSIGNMENT 6 - Scenario 3: Visibility Assertion
 * Site under test: https://the-internet.herokuapp.com/dynamic_controls
 * ============================================================================
 * Reuses the Assignment 3 DynamicControlsPage object (same site) - one more
 * demonstration of the Page Object Model paying off across assignments.
 */
test.describe('Assignment 6 / Visibility Assertion', () => {
  test.beforeEach(async ({ page }) => {
    const controls = new DynamicControlsPage(page);
    await controls.goto();
  });

  test('[Positive] Element visible -> hidden -> visible again after Remove/Add', async ({ page }) => {
    const controls = new DynamicControlsPage(page);

    await expect(controls.checkbox).toBeVisible(); // 1. element visible

    await controls.clickRemoveOrAdd();
    await expect(controls.checkbox).toHaveCount(0); // 2. element hidden (fully removed from DOM)

    await controls.clickRemoveOrAdd();
    await expect(controls.checkbox).toBeVisible(); // element visible again
  });

  test('[Positive] Element enabled/disabled toggles correctly', async ({ page }) => {
    const controls = new DynamicControlsPage(page);

    await expect(controls.gatedInput).toBeDisabled(); // 3. element disabled by default

    await controls.clickEnable();
    await controls.waitForSpinnerToFinish();
    await expect(controls.gatedInput).toBeEnabled(); // element enabled/disabled toggle

    await controls.clickDisable();
    await controls.waitForSpinnerToFinish();
    await expect(controls.gatedInput).toBeDisabled();
  });

  test('[Negative] Hidden element cannot be interacted with', async ({ page }) => {
    const controls = new DynamicControlsPage(page);

    await controls.clickRemoveOrAdd(); // removes the checkbox
    await expect(controls.checkbox).toHaveCount(0);

    // Attempting to act on a removed element should fail fast rather than hang;
    // we assert on its absence instead of trying to click it.
    await expect(controls.checkboxContainer.locator('input')).toHaveCount(0);
  });
});
