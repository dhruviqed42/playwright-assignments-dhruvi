/**
 * FilterPage – Assignment 12 POM
 * Handles category/filter sidebar on automationexercise.com
 */
class FilterPage {
  constructor(page) {
    this.page = page;

    this.categorySection  = page.locator('.left-sidebar');
    this.categoryLinks    = page.locator('.panel-title a');
    this.subCategoryLinks = page.locator('.panel-body a');
    this.productCards     = page.locator('.product-image-wrapper');
    this.categoryHeading  = page.locator('.features_items h2.title');
  }

  async goto() {
    await this.page.goto('/products');
    await this.page.waitForLoadState('networkidle');
  }

  async clickCategory(categoryName) {
    await this.categoryLinks.filter({ hasText: categoryName }).first().click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickSubCategory(subCategoryName) {
    const link = this.subCategoryLinks.filter({ hasText: subCategoryName }).first();
    await link.waitFor({ state: 'visible' });
    await link.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getProductCount() {
    return this.productCards.count();
  }

  async getCategoryHeadingText() {
    const text = await this.categoryHeading.textContent().catch(() => '');
    return text.trim();
  }
}

module.exports = { FilterPage };
