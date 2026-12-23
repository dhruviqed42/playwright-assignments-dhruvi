/**
 * FilterPage - Page Object for the category/brand sidebar filters on
 * https://automationexercise.com/products
 */
class FilterPage {
  constructor(page) {
    this.page = page;

    this.categorySidebar = page.locator('.left-sidebar');
    this.womenCategoryToggle = page.locator('a[href="#Women"]');
    this.menCategoryToggle = page.locator('a[href="#Men"]');

    this.titleHeading = page.locator('.title.text-center');
    this.productCards = page.locator('.product-image-wrapper');

    this.brandLinks = page.locator('.brands-name a');
  }

  async goto() {
    await this.page.goto('/products');
  }

  /**
   * Expands a top-level category (Women/Men/Kids) then clicks a sub-category
   * link inside it, e.g. selectCategory('Women', 'Dress').
   */
  async selectCategory(category, subCategory) {
    await this.page.locator(`a[href="#${category}"]`).click();
    await this.page
      .locator(`#${category}`)
      .getByRole('link', { name: subCategory })
      .click();
  }

  async selectBrand(brandName) {
    await this.brandLinks.filter({ hasText: brandName }).click();
  }

  async getResultsTitle() {
    return this.titleHeading.textContent();
  }

  async getResultCount() {
    return this.productCards.count();
  }

  async resetToAllProducts() {
    await this.page.goto('/products');
    await this.titleHeading.waitFor({ state: 'visible' });
  }
}

module.exports = { FilterPage };
