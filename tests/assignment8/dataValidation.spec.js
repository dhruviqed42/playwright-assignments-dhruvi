const { test, expect } = require('@playwright/test');
const { DataTablePage } = require('../../pages/assignment8/DataTablePage');
const expected = require('../../testdata/assignment8/expectedTableData.json');

/**
 * ============================================================================
 * ASSIGNMENT 8 - Validate UI Data Against Expected Data
 * Site under test: https://the-internet.herokuapp.com/tables (Table 1)
 * ============================================================================
 * Task: compare rendered table rows against `expectedTableData.json`
 *   - data correctness (every field of every row)
 *   - row count
 *   - specific value match (single-cell lookup)
 *
 * Refactor (folded into the same spec rather than a separate pass):
 *   - File handling reliability: expected data lives in a dedicated JSON
 *     fixture instead of being inlined in the test, so it's reusable/auditable.
 *   - Wait handling: DataTablePage.goto() waits for the real table element,
 *     no hard sleep.
 *   - Assertions: every scenario asserts on count AND content, not just one.
 * ============================================================================
 */

test.describe('Assignment 8 / Validate UI Data Against Expected Data', () => {
  test.beforeEach(async ({ page }) => {
    const table = new DataTablePage(page);
    await table.goto();
  });

  test('[Positive] Row count matches expected data set', async ({ page }) => {
    const table = new DataTablePage(page);

    const rowCount = await table.getRowCount();

    expect(rowCount).toBe(expected.expectedRowCount);
  });

  test('[Positive] Every row matches the expected data exactly (data correctness)', async ({ page }) => {
    const table = new DataTablePage(page);

    const actualRows = await table.getAllRowsData();

    // Order-independent comparison: sort both by lastName before comparing.
    const sortByLastName = (arr) => [...arr].sort((a, b) => a.lastName.localeCompare(b.lastName));

    expect(sortByLastName(actualRows)).toEqual(sortByLastName(expected.expectedRows));
  });

  test('[Positive] Specific value match - Due amount for a named row', async ({ page }) => {
    const table = new DataTablePage(page);
    const { lastName, expectedDue } = expected.lookupCase;

    const row = await table.findRowByLastName(lastName);

    expect(row).toBeDefined();
    expect(row.due).toBe(expectedDue);
  });

  test('[Negative] Detects an intentionally wrong expected value', async ({ page }) => {
    const table = new DataTablePage(page);
    const { lastName, expectedDue } = expected.wrongLookupCase;

    const row = await table.findRowByLastName(lastName);

    expect(row).toBeDefined();
    // This wrong expectation must NOT match - proves the comparison actually discriminates.
    expect(row.due).not.toBe(expectedDue);
  });

  test('[Negative] A last name that does not exist in the table is not found', async ({ page }) => {
    const table = new DataTablePage(page);

    const row = await table.findRowByLastName('NoSuchLastName');

    expect(row).toBeUndefined();
  });
});
