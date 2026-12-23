const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/assignment4/HomePage');
const { ContactUsPage } = require('../../pages/assignment4/ContactUsPage');
const contactData = require('../../testdata/assignment4/contactData.json');

/**
 * ============================================================================
 * ASSIGNMENT 4 - Scenario 1: Form-Based Application
 * Site under test: https://automationexercise.com/contact_us
 * ============================================================================
 * >= 3 assertions per scenario, at least 1 negative case, plus:
 *   - required field validation
 *   - email format validation
 */

test.describe('Assignment 4 / Scenario 1: Form-Based Application (Contact Us)', () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.goToContactUs();
  });

  test('[Positive] Fill all required fields and submit -> success message shown', async ({ page }) => {
    const contactUs = new ContactUsPage(page);
    const data = contactData.validContact;

    await expect(contactUs.getInTouchHeading).toBeVisible(); // assertion 1
    await contactUs.fillForm(data);
    await contactUs.submitAndAcceptDialog();

    await expect(contactUs.successMessage).toBeVisible(); // assertion 2
    await expect(contactUs.successMessage).toContainText('Success! Your details have been submitted successfully.'); // assertion 3
  });

  test('[Negative] Required field validation - empty Name and Message block submission', async ({ page }) => {
    const contactUs = new ContactUsPage(page);
    const data = contactData.missingRequiredFields;

    await contactUs.fillForm(data);

    const nameInvalid = await contactUs.isRequiredFieldInvalid(contactUs.nameInput); // assertion 1
    expect(nameInvalid).toBe(true);
    const messageInvalid = await contactUs.isRequiredFieldInvalid(contactUs.messageTextarea); // assertion 2
    expect(messageInvalid).toBe(true);

    // Native HTML5 validation blocks the click before our confirm() dialog would even appear
    await contactUs.submitButton.click();
    await expect(contactUs.successMessage).not.toBeVisible(); // assertion 3
  });

  test('[Negative] Email format validation - malformed email blocks submission', async ({ page }) => {
    const contactUs = new ContactUsPage(page);
    const data = contactData.invalidEmailFormat;

    await contactUs.fillForm(data);

    const emailInvalid = await contactUs.isRequiredFieldInvalid(contactUs.emailInput); // assertion 1
    expect(emailInvalid).toBe(true);

    await contactUs.submitButton.click();
    await expect(contactUs.successMessage).not.toBeVisible(); // assertion 2
    await expect(page).toHaveURL(/contact_us/); // assertion 3 - stayed on the form, no navigation happened
  });
});
