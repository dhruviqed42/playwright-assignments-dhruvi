/**
 * PracticeFormPage - Page Object for https://demoqa.com/automation-practice-form
 *
 * Notes on this site's known quirks (documented so they aren't mistaken for
 * flakiness later):
 *  - It's an ad-supported demo site: banner/ad iframes sometimes overlap the
 *    Submit button, so we scroll it into view and use a normal click; if the
 *    site's ad layout ever changes, a `force: true` fallback is the usual fix.
 *  - State/City are NOT native <select> elements, they're React-Select
 *    widgets, so we click the widget to open it and click the option text
 *    instead of using selectOption().
 */
class PracticeFormPage {
  constructor(page) {
    this.page = page;

    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#userEmail');
    this.mobileInput = page.locator('#userNumber');

    // Radio buttons - the visible <label> is what's clickable (input itself is visually hidden)
    this.genderRadioLabel = (gender) => page.locator('label', { hasText: gender });

    // Checkboxes (hobbies) - same pattern, click the label
    this.hobbyCheckboxLabel = (hobby) => page.locator('label', { hasText: hobby });

    // React-Select dropdowns
    this.stateDropdown = page.locator('#state');
    this.cityDropdown = page.locator('#city');

    this.submitButton = page.locator('#submit');

    // Success modal shown after a valid submit
    this.successModalTitle = page.locator('#example-modal-sizes-title-lg');
    this.modalCloseButton = page.locator('#closeLargeModal');
  }

  async goto() {
    await this.page.goto('/automation-practice-form');
    // The site sometimes shows a fixed ad footer that intercepts clicks; scrolling
    // the form heading into view first keeps subsequent interactions reliable.
    await this.page.locator('.practice-form-wrapper').scrollIntoViewIfNeeded();
  }

  async fillFirstName(value) {
    await this.firstNameInput.fill(value);
  }

  async fillLastName(value) {
    await this.lastNameInput.fill(value);
  }

  async fillEmail(value) {
    await this.emailInput.fill(value);
  }

  async fillMobile(value) {
    await this.mobileInput.fill(value);
  }

  async selectGender(gender) {
    await this.genderRadioLabel(gender).click();
  }

  async selectHobby(hobby) {
    await this.hobbyCheckboxLabel(hobby).click();
  }

  async selectState(stateName) {
    await this.stateDropdown.click();
    await this.page.getByText(stateName, { exact: true }).click();
  }

  async selectCity(cityName) {
    await this.cityDropdown.click();
    await this.page.getByText(cityName, { exact: true }).click();
  }

  /**
   * Fills the full form from a data object. Any field left undefined in
   * `data` is simply skipped (used by the negative "missing field" scenario).
   */
  async fillForm(data) {
    if (data.firstName) await this.fillFirstName(data.firstName);
    if (data.lastName) await this.fillLastName(data.lastName);
    if (data.email) await this.fillEmail(data.email);
    if (data.gender) await this.selectGender(data.gender);
    if (data.mobile) await this.fillMobile(data.mobile);
    if (data.state) await this.selectState(data.state);
    if (data.city) await this.selectCity(data.city);
  }

  async submit() {
    await this.submitButton.scrollIntoViewIfNeeded();
    await this.submitButton.click();
  }

  async isSuccessModalVisible() {
    return this.successModalTitle.isVisible();
  }

  /**
   * Returns the CSS border-color the browser applies to a required-but-empty
   * field, so negative tests can assert on the visual invalid state instead
   * of relying on a modal that never appears.
   */
  async getFieldBorderColor(locator) {
    return locator.evaluate((el) => window.getComputedStyle(el).borderColor);
  }
}

module.exports = { PracticeFormPage };
