// @ts-check
/**
 * ============================================================================
 * ASSIGNMENT 11 – Part 1 (BEFORE): Raw tests – no Page Object Model
 * Site: https://the-internet.herokuapp.com
 * ============================================================================
 *
 * These three tests are intentionally written WITHOUT Page Objects – they
 * inline every locator and action directly in the test body. This is the
 * "before" state that students convert to POM in Part 2.
 *
 * Problems with this approach (documented to make the refactor motivation clear):
 *   ✗ Locators are copy-pasted across tests → single locator change = N edits
 *   ✗ Navigation / setup logic is repeated in every test
 *   ✗ No reusable action methods → test bodies are long and hard to read
 *   ✗ Hard to see WHAT is being tested (lost in HOW)
 *
 * Tests:
 *   1. Login flow – valid credentials → secure area
 *   2. Login flow – invalid credentials → error message
 *   3. Dynamic loading – element appears after clicking Start
 */

const { test, expect } = require('@playwright/test');

// ── Test 1: Successful login ──────────────────────────────────────────────────
test('[BEFORE] Successful login with valid credentials reaches secure area', async ({ page }) => {
  await page.goto('/login');

  // Repeated inline locators (no reuse)
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('SuperSecretPassword!');
  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/secure/);
  await expect(page.locator('#flash.success')).toBeVisible();
  await expect(page.locator('#flash.success')).toContainText('You logged into a secure area!');
  await expect(page.locator('h2')).toContainText('Secure Area');
});

// ── Test 2: Failed login ───────────────────────────────────────────────────────
test('[BEFORE] Login with wrong password shows error message', async ({ page }) => {
  await page.goto('/login');

  // Same locators as Test 1 – duplicated, brittle
  await page.locator('#username').fill('tomsmith');
  await page.locator('#password').fill('wrongpassword');
  await page.locator('button[type="submit"]').click();

  await expect(page).toHaveURL(/login/);
  await expect(page.locator('#flash.error')).toBeVisible();
  await expect(page.locator('#flash.error')).toContainText('Your password is invalid!');
});

// ── Test 3: Dynamic loading ────────────────────────────────────────────────────
test('[BEFORE] Dynamic loading – element appears after clicking Start', async ({ page }) => {
  await page.goto('/dynamic_loading/1');

  // Heading visible before click
  await expect(page.locator('h4')).toContainText('Example 1: Element on page that is hidden');

  await page.locator('#start button').click();

  // Wait for loading bar to disappear then element to appear
  await expect(page.locator('#finish')).toBeVisible({ timeout: 15000 });
  await expect(page.locator('#finish h4')).toContainText('Hello World!');
});
