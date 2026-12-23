const { test, expect } = require('@playwright/test');
const { RefactoredSearchAndCartPage } = require('../../pages/assignment5/RefactoredSearchAndCartPage');

/**
 * ============================================================================
 * ASSIGNMENT 5 - Refactor of Assignment 4 (Day 4) scripts
 * Site under test: https://automationexercise.com (same as Assignment 4)
 * ============================================================================
 * Part 1: at least 5 locators replaced with getByRole / getByText / getByLabel
 *         style locators instead of raw CSS/XPath (see RefactoredSearchAndCartPage.js).
 * Part 2: stability - fixed 2 flaky steps (early hover, early modal-dismiss
 *         click) and added an explicit visibility assertion in the flow.
 * See REFACTOR-NOTES.md in this folder for the full before/after breakdown.
 */

test.describe('Assignment 5 / Refactored Search + Cart Flow', () => {
  test.beforeEach(async ({ page }) => {
    const flow = new RefactoredSearchAndCartPage(page);
    await flow.goto();
  });

  test('[Positive] Refactored search returns relevant, visible results', async ({ page }) => {
    const flow = new RefactoredSearchAndCartPage(page);

    await flow.searchFor('Dress');

    await expect(flow.searchedProductsHeading).toBeVisible(); // visibility assertion
    const count = await flow.productCards.count();
    expect(count).toBeGreaterThan(0);
  });

  test('[Positive] Refactored add-to-cart flow is stable across repeated additions', async ({ page }) => {
    const flow = new RefactoredSearchAndCartPage(page);

    await flow.addProductToCartByIndex(0);
    await flow.addProductToCartByIndex(1);
    await flow.addProductToCartByIndex(2);

    await flow.goToCart();

    const rowCount = await flow.getCartRowCount();
    expect(rowCount).toBe(3);

    const quantities = await flow.getCartQuantities();
    expect(quantities.every((q) => q === 1)).toBe(true);
    await expect(flow.cartRows.first()).toBeVisible(); // explicit visibility check
  });

  test('[Negative] Searching a non-existent keyword still renders a stable, empty results state', async ({ page }) => {
    const flow = new RefactoredSearchAndCartPage(page);

    await flow.searchFor('zzz_no_such_product_xyz123');

    await expect(flow.searchedProductsHeading).toBeVisible();
    const count = await flow.productCards.count();
    expect(count).toBe(0);
  });
});
