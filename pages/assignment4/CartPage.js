/**
 * CartPage - Page Object covering both the Products listing's "Add to cart"
 * interaction and the resulting /view_cart page, for
 * https://automationexercise.com
 */
class CartPage {
  constructor(page) {
    this.page = page;

    // Products listing
    this.productCards = page.locator('.product-image-wrapper');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });

    // /view_cart page
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.cartItemNames = page.locator('.cart_description h4 a');
    this.cartItemPrices = page.locator('.cart_price p');
    this.cartItemQuantities = page.locator('.cart_quantity button');
    this.cartItemTotals = page.locator('.cart_total_price');
  }

  /**
   * Adds the nth product (0-indexed) on the currently-open products listing
   * to the cart, then dismisses the "Added!" modal via Continue Shopping.
   */
  async addProductToCartByIndex(index) {
    const card = this.productCards.nth(index);
    await card.hover();
    await card.getByText('Add to cart').click();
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

  async getCartItemQuantities() {
    const texts = await this.cartItemQuantities.allTextContents();
    return texts.map((t) => parseInt(t.trim(), 10));
  }
}

module.exports = { CartPage };
