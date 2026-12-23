// @ts-check
/**
 * ============================================================================
 * ASSIGNMENT 11 – Part 2 (AFTER): Refactored with Page Object Model (45m)
 * Site: https://the-internet.herokuapp.com
 * ============================================================================
 *
 * WHAT CHANGED (before → after):
 *   ✓ All locators moved to LoginPage / DynamicLoadingPage classes
 *   ✓ `login()` action method – one call replaces 3 repeated lines
 *   ✓ `beforeEach` handles navigation once per describe block
 *   ✓ Test bodies read as WHAT, not HOW
 *   ✓ Changing a locator = change in ONE place (the page object)
 *
 * Assignment 11 Part 2 also includes the "Refactor the scripts" task:
 *   See pages/assignment11/after/ for the updated POMs.
 */

const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../../pages/assignment11/after/LoginPage');
const { DynamicLoadingPage } = require('../../../pages/assignment11/after/DynamicLoadingPage');

// ── Login tests ───────────────────────────────────────────────────────────────
test.describe('Assignment 11 / After – Login Flow (POM)', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('[AFTER] Valid credentials → secure area', async ({ page }) => {
    await loginPage.login('tomsmith', 'SuperSecretPassword!');

    await expect(page).toHaveURL(/secure/);
    await expect(loginPage.successFlash).toBeVisible();
    await expect(loginPage.successFlash).toContainText('You logged into a secure area!');
    await expect(loginPage.secureAreaHeading).toContainText('Secure Area');
  });

  test('[AFTER] Invalid password → error flash, stays on login page', async ({ page }) => {
    await loginPage.login('tomsmith', 'wrongpassword');

    await expect(page).toHaveURL(/login/);
    await expect(loginPage.errorFlash).toBeVisible();
    await expect(loginPage.errorFlash).toContainText('Your password is invalid!');
  });

  test('[AFTER] Empty username → error flash shown', async ({ page }) => {
    await loginPage.login('', 'SuperSecretPassword!');

    await expect(loginPage.errorFlash).toBeVisible();
    await expect(page).toHaveURL(/login/);
  });

  test('[AFTER] Empty password → error flash shown', async ({ page }) => {
    await loginPage.login('tomsmith', '');

    await expect(loginPage.errorFlash).toBeVisible();
    await expect(page).toHaveURL(/login/);
  });
});

// ── Dynamic loading tests ─────────────────────────────────────────────────────
test.describe('Assignment 11 / After – Dynamic Loading (POM)', () => {
  test('[AFTER] Example 1 – hidden element appears after clicking Start', async ({ page }) => {
    const dynamicPage = new DynamicLoadingPage(page);
    await dynamicPage.gotoExample(1);

    await expect(dynamicPage.exampleHeading).toContainText('Example 1');

    await dynamicPage.clickStart();
    await dynamicPage.waitForFinish();

    await expect(dynamicPage.finishHeading).toContainText('Hello World!');
  });

  test('[AFTER] Example 2 – rendered-after-load element is visible', async ({ page }) => {
    const dynamicPage = new DynamicLoadingPage(page);
    await dynamicPage.gotoExample(2);

    await dynamicPage.clickStart();
    await dynamicPage.waitForFinish();

    await expect(dynamicPage.finishHeading).toContainText('Hello World!');
  });
});
