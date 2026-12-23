const { test, expect } = require('@playwright/test');
const { WindowsPage } = require('../../pages/assignment3/WindowsPage');

/**
 * ============================================================================
 * ASSIGNMENT 3 - Child Window / Popup Handling
 * Site under test: https://the-internet.herokuapp.com/windows
 * ============================================================================
 * Flow: 1. Click link that opens a new window
 *       2. Switch context to the popup
 *       3. Validate something in the popup
 *       4. Return to the main page and validate it's unaffected
 */
test.describe('Assignment 3 / Popup Handling', () => {
  test('[Positive] New window opens, shows expected content, and main page remains intact', async ({ page }) => {
    const windowsPage = new WindowsPage(page);
    await windowsPage.goto();
    await expect(windowsPage.heading).toBeVisible();

    // 1 & 2: click opens a new window, we capture and switch to that context
    const popup = await windowsPage.openNewWindow();

    // 3: validate content inside the new window
    await expect(popup).toHaveURL(/new/);
    await expect(popup.getByRole('heading', { name: 'New Window' })).toBeVisible();

    // 4: close popup and return to / validate the main page
    await popup.close();
    await expect(windowsPage.heading).toBeVisible();
    await expect(page).toHaveURL(/windows$/);
  });

  test('[Negative] Popup window does not contain content from the main page', async ({ page }) => {
    const windowsPage = new WindowsPage(page);
    await windowsPage.goto();

    const popup = await windowsPage.openNewWindow();

    // The main page's heading text should NOT be present in the popup
    await expect(popup.getByRole('heading', { name: 'Opening a new window' })).toHaveCount(0);

    await popup.close();
  });
});
