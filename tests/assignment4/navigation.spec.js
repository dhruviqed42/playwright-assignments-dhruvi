const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/assignment4/HomePage');

/**
 * ============================================================================
 * ASSIGNMENT 4 - Scenario 5: Navigation Flow
 * Site under test: https://automationexercise.com
 * ============================================================================
 * Validates: correct page loads + title/heading acts as a breadcrumb check
 * for each hop across the nav bar.
 */

test.describe('Assignment 4 / Scenario 5: Navigation Flow', () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
  });

  test('[Positive] Navigate Home -> Products -> Cart -> Signup/Login, each page loads correctly', async ({ page }) => {
    const home = new HomePage(page);

    await home.goToProducts();
    await expect(page).toHaveURL(/\/products$/); // assertion 1
    await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible(); // assertion 2 (page title/heading)

    await home.goToCart();
    await expect(page).toHaveURL(/\/view_cart$/); // assertion 3
    await expect(page.getByText('Shopping Cart')).toBeVisible(); // assertion 4

    await home.goToSignupLogin();
    await expect(page).toHaveURL(/\/login$/); // assertion 5
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible(); // assertion 6
  });

  test('[Positive] Navigate to Contact Us and back Home', async ({ page }) => {
    const home = new HomePage(page);

    await home.goToContactUs();
    await expect(page).toHaveURL(/\/contact_us$/); // assertion 1
    await expect(page.getByRole('heading', { name: 'Get In Touch' })).toBeVisible(); // assertion 2

    await home.goHome();
    await expect(page).toHaveURL('https://automationexercise.com/'); // assertion 3
  });

  test('[Negative] Directly visiting an unknown route does not silently succeed as a known page', async ({ page }) => {
    const response = await page.goto('/this-route-does-not-exist-xyz');

    // automationexercise.com serves its normal shell for unknown routes rather than a 404,
    // so we assert on the ABSENCE of any real page heading instead of a status code.
    expect(response.status()).toBeLessThan(500); // assertion 1 - server didn't error
    await expect(page.getByRole('heading', { name: 'All Products' })).not.toBeVisible(); // assertion 2
    await expect(page.getByRole('heading', { name: 'Get In Touch' })).not.toBeVisible(); // assertion 3
  });
});
