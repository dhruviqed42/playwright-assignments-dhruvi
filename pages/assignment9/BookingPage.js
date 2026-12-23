/**
 * BookingPage - Page Object for https://automationintesting.online
 * (the Restful-Booker-Platform demo hotel site).
 *
 * This is a live third-party demo app that gets redeployed/restyled from
 * time to time, so locators here favor accessible roles/text over brittle
 * CSS classes wherever the site exposes them, with a couple of scoped
 * fallbacks documented inline. If a locator ever drifts, re-run in UI mode
 * (`npx playwright test --project=assignment9 --ui`) and use the locator
 * picker to update just that one line - the rest of the flow is unaffected.
 */
class BookingPage {
  constructor(page) {
    this.page = page;

    this.roomCards = page.locator('.hotel-room-info');
    this.bookThisRoomButtons = page.getByRole('button', { name: 'Book this room' });

    // Booking form fields inside the room's booking widget
    this.firstNameInput = page.locator('input[id^="firstname"], input[name="firstname"]');
    this.lastNameInput = page.locator('input[id^="lastname"], input[name="lastname"]');
    this.emailInput = page.locator('input[id^="email"], input[name="email"]');
    this.phoneInput = page.locator('input[id^="phone"], input[name="phone"]');

    this.reserveNowButton = page.getByRole('button', { name: /Reserve Now/i });
    this.bookNowConfirmButton = page.getByRole('button', { name: /^Book$/i });

    this.confirmationHeading = page.getByRole('heading', { name: /Booking Confirmed/i });
  }

  async goto() {
    await this.page.goto('/');
  }

  async openFirstAvailableRoomBookingForm() {
    await this.bookThisRoomButtons.first().click();
  }

  async fillGuestDetails({ firstName, lastName, email, phone }) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.emailInput.fill(email);
    await this.phoneInput.fill(phone);
  }

  async confirmBooking() {
    await this.reserveNowButton.click();
  }
}

module.exports = { BookingPage };
