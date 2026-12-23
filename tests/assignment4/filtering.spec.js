const { test, expect } = require('@playwright/test');
const { FilterPage } = require('../../pages/assignment4/FilterPage');

/**
 * ============================================================================
 * ASSIGNMENT 4 - Scenario 4: Filtering / Listing Page
 * Site under test: https://automationexercise.com/products
 * ============================================================================
 * Complexity added: multiple filters applied in sequence, and a reset back
 * to the unfiltered listing.
 */

test.describe('Assignment 4 / Scenario 4: Filtering / Listing Page', () => {
  test.beforeEach(async ({ page }) => {
    const filter = new FilterPage(page);
    await filter.goto();
    await expect(filter.titleHeading).toBeVisible();
  });

  test('[Positive] Applying a category filter updates the results dynamically', async ({ page }) => {
    const filter = new FilterPage(page);

    const beforeCount = await filter.getResultCount();
    await filter.selectCategory('Women', 'Dress');

    const title = await filter.getResultsTitle();
    expect(title).toContain('Women - Dress Products'); // assertion 1

    const afterCount = await filter.getResultCount();
    expect(afterCount).toBeGreaterThan(0); // assertion 2 - some dresses exist
    expect(afterCount).not.toBe(beforeCount); // assertion 3 - results actually changed
  });

  test('[Positive] Applying a second (different) category filter changes results again', async ({ page }) => {
    const filter = new FilterPage(page);

    await filter.selectCategory('Women', 'Dress');
    const dressCount = await filter.getResultCount();

    await filter.selectCategory('Men', 'Tshirts');
    const tshirtTitle = await filter.getResultsTitle();
    const tshirtCount = await filter.getResultCount();

    expect(tshirtTitle).toContain('Men - Tshirts Products'); // assertion 1
    expect(tshirtCount).toBeGreaterThan(0); // assertion 2
    expect(tshirtCount).not.toBe(dressCount); // assertion 3 - different filter, different data set
  });

  test('[Negative] Reset back to all products removes the applied filter', async ({ page }) => {
    const filter = new FilterPage(page);

    await filter.selectCategory('Women', 'Dress');
    await expect(filter.titleHeading).toContainText('Dress Products'); // filter is active

    await filter.resetToAllProducts();

    const title = await filter.getResultsTitle();
    expect(title.trim()).toBe('All Products'); // assertion 1 - filter cleared
    const count = await filter.getResultCount();
    expect(count).toBeGreaterThan(0); // assertion 2
    await expect(page).toHaveURL(/\/products$/); // assertion 3
  });
});
