const path = require('path');
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../pages/assignment4/HomePage');
const { ContactUsPage } = require('../../pages/assignment4/ContactUsPage');
const contactData = require('../../testdata/assignment4/contactData.json');

/**
 * ============================================================================
 * ASSIGNMENT 7 - File Handling
 * MANDATORY: extends a Day 4 (Assignment 4) scenario - here, Scenario 1
 * (Form-Based Application / Contact Us) - with Option 1: Form + File Upload.
 * Site under test: https://automationexercise.com/contact_us
 * ============================================================================
 * Reuses the Assignment 4 ContactUsPage/HomePage page objects (same site,
 * same form) and layers the file-upload step + extra validations on top.
 */

const SAMPLE_FILE = path.join(__dirname, '..', '..', 'testdata', 'assignment7', 'sample-upload.txt');
const REPLACEMENT_FILE = path.join(__dirname, '..', '..', 'testdata', 'assignment7', 'sample-upload-replacement.txt');

test.describe('Assignment 7 / Option 1: Form + File Upload', () => {
  test.beforeEach(async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();
    await home.goToContactUs();
  });

  test('[Positive] Fill form, upload a file, submit -> file + form both accepted', async ({ page }) => {
    const contactUs = new ContactUsPage(page);
    const data = contactData.validContact;

    await contactUs.fillForm(data);
    await contactUs.uploadFile(SAMPLE_FILE);

    // 1. File uploaded successfully - the file input reflects the chosen file name
    const uploadedFileName = await contactUs.fileUploadInput.evaluate((el) => el.files[0]?.name);
    expect(uploadedFileName).toBe('sample-upload.txt');

    await contactUs.submitAndAcceptDialog();

    // 2. Form submitted (native confirm dialog was accepted, no exception thrown)
    // 3. Success message
    await expect(contactUs.successMessage).toBeVisible();
    await expect(contactUs.successMessage).toContainText('Success! Your details have been submitted successfully.');
  });

  test('[Positive] Upload + Replace - swapping the file updates what will be submitted', async ({ page }) => {
    const contactUs = new ContactUsPage(page);
    const data = contactData.validContact;
    await contactUs.fillForm(data);

    await contactUs.uploadFile(SAMPLE_FILE);
    let currentFileName = await contactUs.fileUploadInput.evaluate((el) => el.files[0]?.name);
    expect(currentFileName).toBe('sample-upload.txt');

    // Replace with a different file before submitting
    await contactUs.uploadFile(REPLACEMENT_FILE);
    currentFileName = await contactUs.fileUploadInput.evaluate((el) => el.files[0]?.name);
    expect(currentFileName).toBe('sample-upload-replacement.txt'); // updated file reflected correctly

    await contactUs.submitAndAcceptDialog();
    await expect(contactUs.successMessage).toBeVisible();
  });

  test('[Negative] Submitting without uploading a file still succeeds (upload is optional) but with no file attached', async ({ page }) => {
    const contactUs = new ContactUsPage(page);
    const data = contactData.validContact;
    await contactUs.fillForm(data);

    const fileCount = await contactUs.fileUploadInput.evaluate((el) => el.files.length);
    expect(fileCount).toBe(0); // confirms nothing was attached

    await contactUs.submitAndAcceptDialog();
    await expect(contactUs.successMessage).toBeVisible();
  });
});
