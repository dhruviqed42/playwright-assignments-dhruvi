/**
 * EventsPage – Page Object for the Assignment 10 fixture app (localhost:4173)
 *
 * Covers both the events listing page (/) and the booking detail page (/booking).
 */
class EventsPage {
  constructor(page) {
    this.page = page;

    // Events listing page
    this.sandboxBanner  = page.getByRole('banner', { name: /sandbox/i });
    this.eventsContainer = page.locator('#events-container');
    this.eventCards     = page.locator('.event-card');
    this.errorMsg       = page.locator('#error-msg');

    // Booking detail page
    this.bookingDetail  = page.locator('#booking-detail');
    this.accessDenied   = page.locator('#access-denied');
  }

  async gotoEvents() {
    await this.page.goto('/');
    // Wait for the async fetch to resolve
    await this.page.waitForFunction(
      () => document.getElementById('events-container')?.textContent !== 'Loading...',
      { timeout: 8000 }
    );
  }

  async gotoBooking(id = 1) {
    await this.page.goto(`/booking?id=${id}`);
    await this.page.waitForLoadState('networkidle');
  }

  async getEventCount() {
    return this.eventCards.count();
  }

  async getEventNames() {
    return this.eventCards.locator('strong').allTextContents();
  }

  /** Set a cookie to simulate an authenticated user */
  async setAuthCookie(token) {
    await this.page.context().addCookies([
      {
        name: 'auth',
        value: token,
        url: 'http://localhost:4173',
      },
    ]);
  }
}

module.exports = { EventsPage };
