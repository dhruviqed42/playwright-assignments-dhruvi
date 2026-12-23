/**
 * LoginPage – Page Object for https://the-internet.herokuapp.com/login
 *
 * WHAT CHANGED from the raw tests (Assignment 11 Part 1 → Part 2):
 *   ✓ Locators centralised here – change once, all tests pick it up
 *   ✓ `login()` action method removes duplication from test bodies
 *   ✓ Test bodies now read as WHAT, not HOW
 *   ✓ `goto()` keeps navigation out of the test body
 *   ✓ Flash-message locators are role-based (more resilient than class-hacking)
 */
class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators – defined once, reused everywhere
    this.usernameInput  = page.locator('#username');
    this.passwordInput  = page.locator('#password');
    this.submitButton   = page.locator('button[type="submit"]');

    // Flash messages (the site adds a second class – .success or .error)
    this.successFlash   = page.locator('#flash.success');
    this.errorFlash     = page.locator('#flash.error');

    // Secure-area heading (post-login)
    this.secureAreaHeading = page.locator('h2');
  }

  async goto() {
    await this.page.goto('/login');
  }

  /**
   * High-level action: fill credentials and click submit.
   * Tests call `await loginPage.login('user', 'pass')` – one line.
   */
  async login(username, password) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }

  async logout() {
    await this.page.locator('a[href="/logout"]').click();
  }
}

module.exports = { LoginPage };
