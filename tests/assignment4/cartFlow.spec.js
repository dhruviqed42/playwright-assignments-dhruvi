const { test, expect } = require('@playwright/test');
const { SearchPage } = require('../../pages/assignment4/SearchPage');
const { CartPage } = require('../../pages/assignment4/CartPage');

/**
 * ============================================================================
 * ASSIGNMENT 4 - Scenario 3: Cart / Content Selection Flow
 * Site under test: https://automationexercise.com/products -> /view_cart
 * ============================================================================
 * Validates: correct items listed, count is correct, data consistency
 * between the product listing page and the cart summary page.
 */

test.describe('Assignment 4 / Scenario 3: Cart / Content Selection Flow', () => {
  test.beforeEach(async ({ page }) => {
    const search = new SearchPage(page);
    await search.goto();
    await expect(search.allProductsHeading).toBeVisible();
  });

  test('[Positive] Add two products to cart -> summary page lists them correctly', async ({ page }) => {
    const cart = new CartPage(page);

    const firstProductName = (await cart.productCards.nth(0).locator('.productinfo p').textContent()).trim();
    await cart.addProductToCartByIndex(0);

    const secondProductName = (await cart.productCards.nth(1).locator('.productinfo p').textContent()).trim();
    await cart.addProductToCartByIndex(1);

    await cart.goToCart();

    const rowCount = await cart.getCartRowCount();
    expect(rowCount).toBe(2); // assertion 1: count is correct

    const namesInCart = await cart.getCartItemNames();
    expect(namesInCart).toContain(firstProductName); // assertion 2: correct items listed
    expect(namesInCart).toContain(secondProductName); // assertion 3: correct items listed

    const quantities = await cart.getCartItemQuantities();
    expect(quantities.every((q) => q === 1)).toBe(true); // assertion 4: data consistency (default qty = 1 each)
  });

  test('[Negative] Cart is empty before any product has been added', async ({ page }) => {
    const cart = new CartPage(page);
    await cart.goToCart();

    const rowCount = await cart.getCartRowCount();
    expect(rowCount).toBe(0); // assertion 1
    const names = await cart.getCartItemNames();
    expect(names.length).toBe(0); // assertion 2
    await expect(page).toHaveURL(/view_cart/); // assertion 3
  });
});
