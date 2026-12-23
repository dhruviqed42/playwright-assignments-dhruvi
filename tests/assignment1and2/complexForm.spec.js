const { test, expect } = require('@playwright/test');
const { PracticeFormPage } = require('../../pages/assignment2/PracticeFormPage');
const testData = require('../../testdata/assignment2/formData.json');

/**
 * ============================================================================
 * ASSIGNMENT 2 - Core Hands-on
 * Site under test: https://demoqa.com/automation-practice-form
 * ============================================================================
 */

test.describe('Assignment 2 / Scenario 1: Complex Form', () => {
  test.beforeEach(async ({ page }) => {
    const form = new PracticeFormPage(page);
    await form.goto();
  });

  test('[Positive] Fill dropdown + radio, submit, and validate success modal', async ({ page }) => {
    const form = new PracticeFormPage(page);
    const data = testData.validSubmission;

    await form.fillForm(data);
    await form.submit();

    await expect(form.successModalTitle).toBeVisible();
    await expect(form.successModalTitle).toHaveText(/thanks for submitting the form/i);

    await form.modalCloseButton.click();
    await expect(form.successModalTitle).not.toBeVisible();
  });

  test('[Positive] Alternate data set - different gender/state/city combination', async ({ page }) => {
    const form = new PracticeFormPage(page);
    const data = testData.validSubmissionAlt;

    await form.fillForm(data);
    await form.submit();

    await expect(form.successModalTitle).toBeVisible();
  });
});

test.describe('Assignment 2 / Scenario 2: Validation Scenario', () => {
  test.beforeEach(async ({ page }) => {
    const form = new PracticeFormPage(page);
    await form.goto();
  });

  test('[Negative] Leave required First Name empty -> submit is rejected', async ({ page }) => {
    const form = new PracticeFormPage(page);
    const data = testData.missingFirstName;

    await form.fillForm(data);
    await form.submit();

    // No success modal should appear
    await expect(form.successModalTitle).not.toBeVisible();
    // The browser marks the empty required field invalid (red border)
    const borderColor = await form.getFieldBorderColor(form.firstNameInput);
    expect(borderColor).toBe('rgb(220, 53, 69)');
  });

  test('[Negative] Leave required Mobile Number empty -> submit is rejected', async ({ page }) => {
    const form = new PracticeFormPage(page);
    const data = testData.missingMobile;

    await form.fillForm(data);
    await form.submit();

    await expect(form.successModalTitle).not.toBeVisible();
    const borderColor = await form.getFieldBorderColor(form.mobileInput);
    expect(borderColor).toBe('rgb(220, 53, 69)');
  });

  test('[Negative] Invalid email format is rejected the same way as empty', async ({ page }) => {
    const form = new PracticeFormPage(page);
    const data = testData.invalidEmailFormat;

    await form.fillForm(data);
    await form.submit();

    await expect(form.successModalTitle).not.toBeVisible();
    const borderColor = await form.getFieldBorderColor(form.emailInput);
    expect(borderColor).toBe('rgb(220, 53, 69)');
  });
});
