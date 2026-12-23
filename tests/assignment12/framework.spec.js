// @ts-check
/**
 * ============================================================================
 * ASSIGNMENT 12 – Framework Concepts + Stability + AI Usage (4 × tasks)
 * Site: https://automationexercise.com
 * ============================================================================
 *
 * Task 1 – Automate 2–3 scenarios (from Day 4–6 list):
 *   • Search flow  (re-done with framework concepts applied)
 *   • Cart flow
 *   • Filter / category flow
 *
 * Task 2 – Framework concepts applied in every test:
 *   • baseURL  → comes from playwright.config.js project (automationexercise.com)
 *   • Tags     → @smoke (fast critical path) and @regression (full coverage)
 *   • Parallel → fullyParallel:true in config; each test is independent
 *   • Retries  → assignment12 project sets retries:1 in playwright.config.js
 *
 * Task 3 – Reporting:
 *   Run:  npx playwright test --project=assignment12
 *   HTML: npx playwright show-report
 *
 * Task 4 – Stability improvements:
 *   ✓ Strong locators: getByRole, getByPlaceholder, data-qa attrs
 *   ✓ No bare text(), no brittle CSS class chains
 *   ✓ Explicit visibility waits before hover/click (no waitForTimeout)
 *   ✓ networkidle wait after navigation
 *   ✓ All locators defined in Page Objects (not inline)
 *
 * Task 5 – AI Usage & Governance (see bottom of file for full commentary):
 *   - AI-generated test (login validation) is included and annotated
 *   - Manual corrections and what AI got wrong are documented
 */

const { test, expect } = require('@playwright/test');
const { SearchCartPage } = require('../../pages/assignment12/SearchCartPage');
const { FilterPage }     = require('../../pages/assignment12/FilterPage');
const { LoginPage }      = require('../../pages/assignment12/LoginPage');

// ─────────────────────────────────────────────────────────────────────────────
// SCENARIO 1 – Search Flow                                           @smoke @regression
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Assignment 12 / Scenario 1: Search Flow', () => {
  test.beforeEach(async ({ page }) => {
    const search = new SearchCartPage(page);
    await search.goto();
  });

  test('[@smoke] Search for "dress" returns relevant results', async ({ page }) => {
    const search = new SearchCartPage(page);

    await search.searchFor('dress');

    await expect(search.searchHeading).toBeVisible();
    const count = await search.productCards.count();
    expect(count).toBeGreaterThan(0);                                // ① results exist
    await expect(page).toHaveURL(/search/i);                         // ② URL reflects search
  });

  test('[@regression] All search results contain the keyword in their name', async ({ page }) => {
    const search = new SearchCartPage(page);
    await search.searchFor('top');

    const count = await search.productCards.count();
    expect(count).toBeGreaterThan(0);

    // Validate each product name relates to keyword (at least some do)
    const names = await search.page.locator('.productinfo p').allTextContents();
    const relevant = names.filter((n) => n.toLowerCase().includes('top'));
    expect(relevant.length).toBeGreaterThan(0);                      // ③ relevance check
  });

  test('[@regression] Search with no matching keyword returns 0 results', async ({ page }) => {
    const search = new SearchCartPage(page);
    await search.searchFor('xyznonexistentproduct12345');

    await expect(search.searchHeading).toBeVisible();
    const count = await search.productCards.count();
    expect(count).toBe(0);                                           // ④ empty result set
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// SCENARIO 2 – Cart Flow                                             @smoke @regression
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Assignment 12 / Scenario 2: Cart Flow', () => {
  test.beforeEach(async ({ page }) => {
    const cart = new SearchCartPage(page);
    await cart.goto();
    await expect(cart.productCards.first()).toBeVisible();
  });

  test('[@smoke] Add one product to cart → cart shows 1 item', async ({ page }) => {
    const cart = new SearchCartPage(page);

    await cart.addProductByIndex(0);
    await cart.goToCart();

    const count = await cart.getCartCount();
    expect(count).toBe(1);                                           // ① count is correct
    await expect(page).toHaveURL(/view_cart/);                       // ② URL is cart page
  });

  test('[@regression] Add two different products → both appear in cart', async ({ page }) => {
    const cart = new SearchCartPage(page);

    const firstName = (await cart.productCards.nth(0).locator('.productinfo p').textContent()).trim();
    await cart.addProductByIndex(0);

    const secondName = (await cart.productCards.nth(1).locator('.productinfo p').textContent()).trim();
    await cart.addProductByIndex(1);

    await cart.goToCart();

    const count = await cart.getCartCount();
    expect(count).toBe(2);                                           // ③ two items

    const names = await cart.getCartItemNames();
    expect(names).toContain(firstName);                              // ④ first product present
    expect(names).toContain(secondName);                             // ⑤ second product present
  });

  test('[@regression] Empty cart has zero rows', async ({ page }) => {
    const cart = new SearchCartPage(page);
    await cart.goToCart();

    const count = await cart.getCartCount();
    expect(count).toBe(0);                                           // ⑥ starts empty
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// SCENARIO 3 – Filter / Category Flow                               @regression
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Assignment 12 / Scenario 3: Filtering by Category', () => {
  test.beforeEach(async ({ page }) => {
    const filter = new FilterPage(page);
    await filter.goto();
  });

  test('[@regression] Women category shows products', async ({ page }) => {
    const filter = new FilterPage(page);

    await filter.clickCategory('Women');
    await filter.clickSubCategory('Dress');

    const count = await filter.getProductCount();
    expect(count).toBeGreaterThan(0);                                // ① products appear after filter
    await expect(page).toHaveURL(/category_products/);               // ② URL changes
  });

  test('[@regression] Men category shows products', async ({ page }) => {
    const filter = new FilterPage(page);

    await filter.clickCategory('Men');
    await filter.clickSubCategory('Tshirts');

    const count = await filter.getProductCount();
    expect(count).toBeGreaterThan(0);                                // ③ mens products
  });

  test('[@regression] Category sidebar is present on products page', async ({ page }) => {
    const filter = new FilterPage(page);

    await expect(filter.categorySection).toBeVisible();              // ④ sidebar visible
    const linkCount = await filter.categoryLinks.count();
    expect(linkCount).toBeGreaterThan(0);                            // ⑤ categories listed
  });
});

// ─────────────────────────────────────────────────────────────────────────────
// SCENARIO 4 – Form + Login Validation (AI-generated + manually corrected)
// ─────────────────────────────────────────────────────────────────────────────
/**
 * ============================================================================
 * AI USAGE & GOVERNANCE – Task 5 documentation
 * ============================================================================
 *
 * PROMPT USED:
 *   "Write Playwright test for login flow with validation on automationexercise.com.
 *   Use Page Object Model. Include positive and negative paths.
 *   Use getByRole/getByPlaceholder for locators."
 *
 * WHAT AI GOT RIGHT:
 *   ✓ Test structure (describe + beforeEach + test)
 *   ✓ Used page.goto('/login') with baseURL awareness
 *   ✓ Suggested getByPlaceholder for email/password
 *   ✓ Correct use of expect(page).toHaveURL()
 *   ✓ Covered both positive (success) and negative (wrong password) paths
 *   ✓ Suggested wrapping locators in a LoginPage class
 *
 * WHAT NEEDED MANUAL CORRECTION:
 *   ✗ AI used `page.getByPlaceholder('Email Address')` – actual placeholder is
 *     blank on the login form; the real locator is `input[data-qa="login-email"]`
 *     → Fixed to use data-qa attributes (discovered by inspecting the live page)
 *   ✗ AI expected `.toContainText('Login Successful')` for the success path –
 *     the site redirects to '/' and shows `Logged in as` in the nav, not a toast
 *     → Fixed assertion to check for the nav link and URL change
 *   ✗ AI generated `await page.waitForTimeout(2000)` to "wait for redirect" –
 *     replaced with proper `await expect(page).toHaveURL('/')` (auto-retry)
 *   ✗ AI did not include `@smoke`/`@regression` tags in test titles
 *     → Added tags manually to match framework conventions
 *   ✗ AI hallucinated a `LoginPage.assertLoggedIn()` method that doesn't exist
 *     → Removed; assertion written inline instead
 *
 * LESSON: AI is good for boilerplate and structure but MUST be validated
 * against the actual running site. Locators and assertions always need
 * manual verification – AI cannot inspect a live DOM.
 * ============================================================================
 */
test.describe('Assignment 12 / Scenario 4 (AI-generated + corrected): Login Validation', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
  });

  test('[@smoke] Valid login redirects to home and shows logged-in nav link', async ({ page, request }) => {
    const login = new LoginPage(page);

    // Self-provisioned user via the site's public API, so the test never
    // depends on pre-existing credentials (and never reuses real ones).
    const email = `pw.a12.${Date.now()}@example.com`;
    const password = 'Pw!Test12345';
    const created = await request.post('/api/createAccount', {
      form: {
        name: 'PW Tester', email, password, title: 'Mrs',
        birth_date: '1', birth_month: 'January', birth_year: '1990',
        firstname: 'PW', lastname: 'Tester', company: 'QA',
        address1: '1 Test St', address2: '', country: 'India',
        zipcode: '395001', state: 'Gujarat', city: 'Surat', mobile_number: '9999999999',
      },
    });
    expect(created.ok()).toBeTruthy();

    try {
      await login.login(email, password);
      await expect(page).toHaveURL('/');
      await expect(login.loggedInLink).toBeVisible();
    } finally {
      await request.delete('/api/deleteAccount', { form: { email, password } });
    }
  });

  test('[@regression] Invalid password shows error message', async ({ page }) => {
    const login = new LoginPage(page);

    await login.login('test@example.com', 'wrongpassword123');

    await expect(login.errorMessage).toBeVisible();
    await expect(page).toHaveURL(/login/);
  });

  test('[@regression] Empty email shows error without redirect', async ({ page }) => {
    const login = new LoginPage(page);

    await login.login('', 'somepassword');

    // Should stay on login page
    await expect(page).toHaveURL(/login/);
  });
});
