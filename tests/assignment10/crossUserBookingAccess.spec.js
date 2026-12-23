// @ts-check
/**
 * ============================================================================
 * ASSIGNMENT 10 – Part 2: Cross-User Booking Access Denied (30m)
 * ============================================================================
 *
 * Scenario: The booking detail page calls GET /api/booking/:id. The API
 * returns 403 Forbidden when a user who doesn't own booking #99 tries to
 * access it. The page must show an "Access Denied" message and NOT render
 * the booking details.
 *
 * Mocking strategy:
 *   1. The page sends a Bearer token from a cookie.
 *   2. We intercept /api/booking/* and inspect the request headers to decide
 *      whether to return 200 (owner) or 403 (other user).
 *   3. This lets us test the UI's handling of 403 without a real auth server.
 *
 * Concepts demonstrated:
 *   • Inspecting request headers inside page.route()
 *   • Returning 403 conditionally
 *   • Asserting that sensitive data is NOT shown on access denial
 *   • Cookie manipulation to simulate different logged-in users
 */

const { test, expect } = require('@playwright/test');
const { EventsPage } = require('../../pages/assignment10/EventsPage');
const mockData = require('../../testdata/assignment10/mockData.json');

const OWNER_TOKEN   = 'owner-valid-token-abc123';
const OTHER_TOKEN   = 'other-user-token-xyz789';
const BOOKING_ID    = 42;
const OTHER_BOOKING = 99;

test.describe('Assignment 10 / Part 2: Cross-User Booking Access Denied', () => {

  // ── Helper: install the conditional booking route ──────────────────────────
  async function installBookingRoute(page) {
    await page.route('**/api/booking/**', (route) => {
      const authHeader = route.request().headers()['authorization'] || '';
      const token = authHeader.replace('Bearer ', '');

      if (token === OWNER_TOKEN) {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify(mockData.ownerBooking),
        });
      } else {
        route.fulfill({ status: 403, body: 'Forbidden' });
      }
    });
  }

  // ── Positive: owner can see their own booking ──────────────────────────────
  test('[Positive] Owner user sees their own booking details', async ({ page }) => {
    const eventsPage = new EventsPage(page);
    await eventsPage.setAuthCookie(OWNER_TOKEN);
    await installBookingRoute(page);

    await eventsPage.gotoBooking(BOOKING_ID);

    await expect(eventsPage.bookingDetail).toBeVisible();
    await expect(eventsPage.bookingDetail).toContainText(mockData.ownerBooking.guestName);
    await expect(eventsPage.bookingDetail).toContainText(mockData.ownerBooking.room);
    await expect(eventsPage.accessDenied).not.toBeVisible();
  });

  test('[Positive] Booking detail shows correct room and check-in date', async ({ page }) => {
    const eventsPage = new EventsPage(page);
    await eventsPage.setAuthCookie(OWNER_TOKEN);
    await installBookingRoute(page);

    await eventsPage.gotoBooking(BOOKING_ID);

    await expect(eventsPage.bookingDetail).toContainText(mockData.ownerBooking.checkIn);
    await expect(eventsPage.bookingDetail).toContainText(`Booking #${mockData.ownerBooking.id}`);
  });

  // ── Negative: different user gets 403 ─────────────────────────────────────
  test('[Negative] Different user is denied access to another user\'s booking', async ({ page }) => {
    const eventsPage = new EventsPage(page);
    await eventsPage.setAuthCookie(OTHER_TOKEN);  // wrong token → 403
    await installBookingRoute(page);

    await eventsPage.gotoBooking(OTHER_BOOKING);

    await expect(eventsPage.accessDenied).toBeVisible();
    await expect(eventsPage.accessDenied).toContainText(/403|access denied|permission/i);
    await expect(eventsPage.bookingDetail).not.toBeVisible();
  });

  test('[Negative] Unauthenticated user (no token) is denied access', async ({ page }) => {
    // No cookie set → no auth header → server returns 403
    await installBookingRoute(page);

    const eventsPage = new EventsPage(page);
    await eventsPage.gotoBooking(BOOKING_ID);

    await expect(eventsPage.accessDenied).toBeVisible();
    await expect(eventsPage.bookingDetail).not.toBeVisible();
  });

  // ── Sensitive data must NOT leak on 403 ───────────────────────────────────
  test('[Security] Other user\'s guest name does not appear on 403 page', async ({ page }) => {
    const eventsPage = new EventsPage(page);
    await eventsPage.setAuthCookie(OTHER_TOKEN);
    await installBookingRoute(page);

    await eventsPage.gotoBooking(OTHER_BOOKING);

    // The mock returns the ownerBooking data only for owner token; this user
    // gets 403 so the page body must NOT contain the owner's name.
    await expect(
      page.getByText(mockData.ownerBooking.guestName)
    ).not.toBeVisible();
  });

  // ── Verify request inspection works ───────────────────────────────────────
  test('[Advanced] Intercepted request carries the auth header from the cookie', async ({ page }) => {
    const capturedHeaders = [];

    await page.route('**/api/booking/**', async (route) => {
      capturedHeaders.push(route.request().headers()['authorization'] || '');
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockData.ownerBooking),
      });
    });

    const eventsPage = new EventsPage(page);
    await eventsPage.setAuthCookie(OWNER_TOKEN);
    await eventsPage.gotoBooking(BOOKING_ID);

    expect(capturedHeaders.length).toBeGreaterThan(0);
    expect(capturedHeaders[0]).toContain(OWNER_TOKEN);
  });
});
