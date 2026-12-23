const { test, expect } = require('@playwright/test');
const { SearchPage } = require('../../pages/assignment4/SearchPage');
const searchData = require('../../testdata/assignment4/searchData.json');

/**
 * ============================================================================
 * ASSIGNMENT 4 - Scenario 2: Search Flow
 * Site under test: https://automationexercise.com/products
 * ============================================================================
 * Complexity added: partial match vs exact match, case sensitivity, and the
 * "no results" negative path.
 */

test.describe('Assignment 4 / Scenario 2: Search Flow', () => {
  test.beforeEach(async ({ page }) => {
    const search = new SearchPage(page);
    await search.goto();
    await expect(search.allProductsHeading).toBeVisible();
  });

  test('[Positive] Partial-match keyword returns relevant results', async ({ page }) => {
    const search = new SearchPage(page);
    const { keyword, expectSubstringInAllResults } = searchData.partialMatchKeyword;

    await search.searchFor(keyword);

    await expect(search.searchedProductsHeading).toBeVisible(); // assertion 1
    const count = await search.getResultCount();
    expect(count).toBeGreaterThan(0); // assertion 2

    const names = await search.getAllResultNames();
    for (const name of names) {
      expect(name.toLowerCase()).toContain(expectSubstringInAllResults); // assertion 3 (per result)
    }
  });

  test('[Positive] Case sensitivity - uppercase keyword returns the same results as lowercase', async ({ page }) => {
    const lowerSearch = new SearchPage(page);
    await lowerSearch.searchFor(searchData.partialMatchKeyword.keyword);
    const lowerNames = (await lowerSearch.getAllResultNames()).sort();

    await lowerSearch.goto();
    const upperSearch = new SearchPage(page);
    await upperSearch.searchFor(searchData.caseSensitivityKeyword.keyword);
    const upperNames = (await upperSearch.getAllResultNames()).sort();

    expect(upperNames.length).toBe(lowerNames.length); // assertion 1
    expect(upperNames).toEqual(lowerNames); // assertion 2 - search is case-insensitive
    expect(upperNames.length).toBeGreaterThan(0); // assertion 3
  });

  test('[Negative] Nonsense keyword returns zero results', async ({ page }) => {
    const search = new SearchPage(page);
    const { keyword } = searchData.noResultsKeyword;

    await search.searchFor(keyword);

    await expect(search.searchedProductsHeading).toBeVisible(); // assertion 1 - heading still renders
    const count = await search.getResultCount();
    expect(count).toBe(0); // assertion 2 - but with no product cards
    const names = await search.getAllResultNames();
    expect(names.length).toBe(0); // assertion 3
  });
});
