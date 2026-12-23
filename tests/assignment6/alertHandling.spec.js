const { test, expect } = require('@playwright/test');
const { AlertsPage } = require('../../pages/assignment6/AlertsPage');

/**
 * ============================================================================
 * ASSIGNMENT 6 - Scenario 1: Alert Handling
 * Site under test: https://the-internet.herokuapp.com/javascript_alerts
 * ============================================================================
 */
test.describe('Assignment 6 / Alert Handling', () => {
  test.beforeEach(async ({ page }) => {
    const alerts = new AlertsPage(page);
    await alerts.goto();
  });

  test('[Positive] JS alert is accepted and its message is captured', async ({ page }) => {
    const alerts = new AlertsPage(page);

    const message = await alerts.triggerAlertAndAccept();

    expect(message).toBe('I am a JS Alert');
    await expect(alerts.result).toHaveText('You successfully clicked an alert');
  });

  test('[Positive] JS confirm accepted shows the Ok result', async ({ page }) => {
    const alerts = new AlertsPage(page);

    await alerts.triggerConfirmAndAccept();

    await expect(alerts.result).toHaveText('You clicked: Ok');
  });

  test('[Negative] JS confirm dismissed shows the Cancel result', async ({ page }) => {
    const alerts = new AlertsPage(page);

    await alerts.triggerConfirmAndDismiss();

    await expect(alerts.result).toHaveText('You clicked: Cancel');
  });

  test('[Positive] JS prompt accepted with text echoes the entered text', async ({ page }) => {
    const alerts = new AlertsPage(page);

    await alerts.triggerPromptAndAcceptWithText('Playwright rocks');

    await expect(alerts.result).toHaveText('You entered: Playwright rocks');
  });

  test('[Negative] JS prompt dismissed reports no entered value', async ({ page }) => {
    const alerts = new AlertsPage(page);

    await alerts.triggerPromptAndDismiss();

    await expect(alerts.result).toHaveText('You entered: null');
  });
});
