// @ts-check
/**
 * ============================================================================
 * ASSIGNMENT 10 – Part 1: Sandbox Banner Visibility with API Mocking (30m)
 * ============================================================================
 *
 * Scenario: An event-listing app calls GET /api/events on load.
 * When the API response includes `"sandbox": true`, the UI must show a
 * "SANDBOX MODE" banner. When `"sandbox": false` (or absent), the banner
 * must stay hidden.
 *
 * We use page.route() to intercept the fetch call and return controlled
 * mock responses – this is the correct approach for testing UI behaviour
 * that depends on API state without needing a real backend in a specific
 * state. The fixture app (started by playwright.config.js webServer) serves
 * the HTML shell; the tests replace the /api/events response.
 *
 * Concepts demonstrated:
 *   • page.route() to mock a JSON API endpoint
 *   • route.fulfill() with a JSON body
 *   • Verifying UI state changes driven by API data
 *   • Negative path: API error → graceful error state (no crash)
 */

const { test, expect } = require('@playwright/test');
const { EventsPage } = require('../../pages/assignment10/EventsPage');
const mockData = require('../../testdata/assignment10/mockData.json');

test.describe('Assignment 10 / Part 1: Sandbox Banner Visibility', () => {

  // ── Positive: banner appears when API returns sandbox:true ─────────────────
  test('[Positive] Sandbox banner is VISIBLE when API returns sandbox:true', async ({ page }) => {
    // Intercept before navigation
    await page.route('**/api/events', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockData.sandboxEventsResponse),
      })
    );

    const eventsPage = new EventsPage(page);
    await eventsPage.gotoEvents();

    // Banner must be visible
    await expect(eventsPage.sandboxBanner).toBeVisible();
    await expect(eventsPage.sandboxBanner).toContainText(/sandbox/i);
  });

  test('[Positive] Events are rendered in sandbox mode', async ({ page }) => {
    await page.route('**/api/events', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockData.sandboxEventsResponse),
      })
    );

    const eventsPage = new EventsPage(page);
    await eventsPage.gotoEvents();

    const count = await eventsPage.getEventCount();
    expect(count).toBe(mockData.sandboxEventsResponse.events.length);

    const names = await eventsPage.getEventNames();
    for (const ev of mockData.sandboxEventsResponse.events) {
      expect(names).toContain(ev.name);
    }
  });

  // ── Negative: banner hidden when API returns sandbox:false ─────────────────
  test('[Negative] Sandbox banner is HIDDEN when API returns sandbox:false', async ({ page }) => {
    await page.route('**/api/events', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockData.productionEventsResponse),
      })
    );

    const eventsPage = new EventsPage(page);
    await eventsPage.gotoEvents();

    await expect(eventsPage.sandboxBanner).not.toBeVisible();
  });

  // ── Edge: empty event list ─────────────────────────────────────────────────
  test('[Edge] Empty event list renders "No events available" text', async ({ page }) => {
    await page.route('**/api/events', (route) =>
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockData.emptyEventsResponse),
      })
    );

    const eventsPage = new EventsPage(page);
    await eventsPage.gotoEvents();

    await expect(eventsPage.eventsContainer).toContainText(/no events/i);
    await expect(eventsPage.sandboxBanner).not.toBeVisible();
  });

  // ── Negative: API failure → error message shown ────────────────────────────
  test('[Negative] API 500 error → error message shown, no crash', async ({ page }) => {
    await page.route('**/api/events', (route) =>
      route.fulfill({ status: 500, body: 'Internal Server Error' })
    );

    const eventsPage = new EventsPage(page);
    await eventsPage.gotoEvents();

    await expect(eventsPage.errorMsg).toBeVisible();
    await expect(eventsPage.sandboxBanner).not.toBeVisible();
  });

  test('[Negative] Network failure → error message shown, no crash', async ({ page }) => {
    await page.route('**/api/events', (route) => route.abort('failed'));

    const eventsPage = new EventsPage(page);
    await eventsPage.gotoEvents();

    await expect(eventsPage.errorMsg).toBeVisible();
  });

  // ── Route.once: verify real route is restored after one mock ──────────────
  test('[Advanced] Route handler can return a different response on each call', async ({ page }) => {
    let callCount = 0;
    await page.route('**/api/events', (route) => {
      callCount++;
      route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(
          callCount === 1 ? mockData.sandboxEventsResponse : mockData.productionEventsResponse
        ),
      });
    });

    const eventsPage = new EventsPage(page);
    await eventsPage.gotoEvents();

    // First load → sandbox
    await expect(eventsPage.sandboxBanner).toBeVisible();

    // Reload → production (second call)
    await eventsPage.gotoEvents();
    await expect(eventsPage.sandboxBanner).not.toBeVisible();
  });
});
