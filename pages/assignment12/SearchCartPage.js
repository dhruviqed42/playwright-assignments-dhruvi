/**
 * SearchCartPage – Assignment 12 POM
 * Extends the stability improvements from Assignment 5 with strong locators
 * and proper waits for use in the framework-concepts spec.
 * Site: https://automationexercise.com
 */
class SearchCartPage {
  constructor(page) {
    this.page = page;

    // Search
    this.searchInput   = page.getByPlaceholder('Search Product');
    this.searchButton  = page.locator('#submit_search');
    this.searchHeading = page.getByText('Searched Products');
    this.productCards  = page.locator('.product-image-wrapper');

    // Add-to-cart modal
    this.addedModal    = page.getByText('Added!');
    this.continueBtn   = page.getByRole('button', { name: 'Continue Shopping' });

    // Cart page
    this.cartRows      = page.locator('#cart_info_table tbody tr');
    this.cartItemNames = page.locator('.cart_description h4 a');
  }

  async goto() {
    await this.page.goto('/products');
    await this.page.waitForLoadState('networkidle');
  }

  async searchFor(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
    await this.searchHeading.waitFor({ state: 'visible' });
  }

  async addProductByIndex(index) {
    const card = this.productCards.nth(index);
    await card.waitFor({ state: 'visible' });
    await card.hover();
    await card.getByRole('link', { name: 'Add to cart' }).click();
    await this.addedModal.waitFor({ state: 'visible' });
    await this.continueBtn.click();
  }

  async goToCart() {
    await this.page.goto('/view_cart');
    await this.page.waitForLoadState('networkidle');
  }

  async getCartCount() {
    return this.cartRows.count();
  }

  async getCartItemNames() {
    return this.cartItemNames.allTextContents();
  }
}

module.exports = { SearchCartPage };
