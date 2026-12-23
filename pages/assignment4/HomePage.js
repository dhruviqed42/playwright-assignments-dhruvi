/**
 * HomePage - Page Object for https://automationexercise.com
 * Also owns the top nav bar, since it's present (and identical) on every page.
 */
class HomePage {
  constructor(page) {
    this.page = page;

    this.navHome = page.getByRole('link', { name: 'Home', exact: true });
    this.navProducts = page.getByRole('link', { name: 'Products' });
    this.navCart = page.getByRole('link', { name: 'Cart' });
    this.navSignupLogin = page.getByRole('link', { name: 'Signup / Login' });
    this.navTestCases = page.getByRole('link', { name: 'Test Cases' });
    this.navContactUs = page.getByRole('link', { name: 'Contact us' });

    this.featuresItemsHeading = page.getByText('Features Items');
    this.subscriptionHeading = page.getByRole('heading', { name: 'Subscription' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async goToProducts() {
    await this.navProducts.click();
  }

  async goToCart() {
    await this.navCart.click();
  }

  async goToContactUs() {
    await this.navContactUs.click();
  }

  async goToSignupLogin() {
    await this.navSignupLogin.click();
  }

  async goToTestCases() {
    await this.navTestCases.click();
  }

  async goHome() {
    await this.navHome.click();
  }
}

module.exports = { HomePage };
