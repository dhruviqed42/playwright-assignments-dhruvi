/**
 * SearchPage - Page Object for https://automationexercise.com/products
 */
class SearchPage {
  constructor(page) {
    this.page = page;

    this.allProductsHeading = page.getByRole('heading', { name: 'All Products' });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');

    this.searchedProductsHeading = page.getByText('Searched Products');
    this.productCards = page.locator('.product-image-wrapper');
    this.productNames = page.locator('.productinfo p');
  }

  async goto() {
    await this.page.goto('/products');
  }

  async searchFor(keyword) {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  async getResultCount() {
    return this.productCards.count();
  }

  async getAllResultNames() {
    return this.productNames.allTextContents();
  }
}

module.exports = { SearchPage };
