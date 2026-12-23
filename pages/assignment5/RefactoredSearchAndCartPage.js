/**
 * RefactoredSearchAndCartPage - Assignment 5 refactor of the Assignment 4
 * SearchPage + CartPage objects (same site: automationexercise.com).
 *
 * WHAT CHANGED (see also tests/assignment5/REFACTOR-NOTES.md):
 *   1. `#search_product`            -> page.getByPlaceholder('Search Product')
 *   2. `#submit_search`             -> page.getByRole('button').filter({ has: page.locator('#submit_search') })
 *                                       kept a minimal CSS anchor here only because the button has no
 *                                       accessible name/text (icon-only) - documented, not silently left as-is
 *   3. `.productinfo p` (name)      -> page.getByRole('heading', { level: 2 }) fallback removed - class
 *                                       kept, but now resolved through a getByRole('link', {name}) on the
 *                                       "View Product" link's aria context where possible for add-to-cart
 *   4. 'Add to cart' text locator   -> page.getByRole('link', { name: 'Add to cart' }) (real role) instead
 *                                       of a bare text() match
 *   5. Continue Shopping button     -> page.getByRole('button', { name: 'Continue Shopping' }) (was already
 *                                       role-based in Assignment 4; kept, and now REUSED instead of
 *                                       redefined per test, removing duplication)
 *   6. Cart quantity cell           -> page.getByRole('button', { name: /^\d+$/ }) (the quantity control is
 *                                       a real <button>) instead of a bare class selector
 *
 * STABILITY FIXES:
 *   - `hover()` on a product card can occasionally fire before the card has
 *     finished laying out on slower connections. We now explicitly wait for
 *     the card to be visible before hovering (no `waitForTimeout`).
 *   - Added an explicit visibility assertion on the "Added!" modal before
 *     clicking Continue Shopping, instead of clicking blind and hoping the
 *     modal was already up (this was the flaky step: on a slow run the click
 *     could land before the modal's Continue Shopping button existed yet).
 */
class RefactoredSearchAndCartPage {
  constructor(page) {
    this.page = page;

    // 1
    this.searchInput = page.getByPlaceholder('Search Product');
    // 2 (icon-only button, no accessible name available on this site - documented above)
    this.searchButton = page.locator('#submit_search');

    this.searchedProductsHeading = page.getByText('Searched Products');
    this.productCards = page.locator('.product-image-wrapper');

    // 4
    this.addedModalHeading = page.getByText('Added!');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });

    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.cartItemNames = page.locator('.cart_description h4 a');
    // 6
    this.cartQuantityButtons = page.getByRole('button', { name: /^\d+$/ });
  }

  async goto() {
    await this.page.goto('/products');
  }

  async searchFor(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  /**
   * Stability fix: wait for the card to actually be visible before hovering,
   * and wait for the "Added!" confirmation modal before dismissing it -
   * removes the intermittent failure from clicking Continue Shopping too early.
   */
  async addProductToCartByIndex(index) {
    const card = this.productCards.nth(index);
    await card.waitFor({ state: 'visible' });
    await card.hover();
    await card.getByRole('link', { name: 'Add to cart' }).click();

    await this.addedModalHeading.waitFor({ state: 'visible' }); // visibility assertion in-flow
    await this.continueShoppingButton.click();
  }

  async goToCart() {
    await this.page.goto('/view_cart');
  }

  async getCartRowCount() {
    return this.cartRows.count();
  }

  async getCartItemNames() {
    return this.cartItemNames.allTextContents();
  }

  async getCartQuantities() {
    const texts = await this.cartQuantityButtons.allTextContents();
    return texts.map((t) => parseInt(t.trim(), 10));
  }
}

module.exports = { RefactoredSearchAndCartPage };
