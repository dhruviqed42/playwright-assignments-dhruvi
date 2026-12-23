/**
 * LoginPage for https://automationexercise.com
 * Used in Assignment 12 login/form scenario.
 */
class LoginPage {
  constructor(page) {
    this.page = page;

    this.emailInput    = page.locator('input[data-qa="login-email"]');
    this.passwordInput = page.locator('input[data-qa="login-password"]');
    this.submitButton  = page.locator('button[data-qa="login-button"]');

    this.loginHeading  = page.getByRole('heading', { name: 'Login to your account' });
    this.errorMessage  = page.getByText('Your email or password is incorrect!');
    this.loggedInLink  = page.getByRole('link', { name: /logged in as/i });
  }

  async goto() {
    await this.page.goto('/login');
    await this.loginHeading.waitFor({ state: 'visible' });
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}

module.exports = { LoginPage };
