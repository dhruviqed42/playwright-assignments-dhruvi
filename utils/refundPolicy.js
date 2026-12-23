/**
 * refundPolicy - plain business-logic module for Assignment 9's
 * "Refund Eligibility Check" task.
 *
 * NOTE ON WHY THIS ISN'T A UI TEST: the demo booking site used for the Full
 * Booking Flow scenario (automationintesting.online) does not expose a
 * cancellation/refund workflow in its UI, so there is nothing to click
 * through. Cancellation-policy logic like this is exactly the kind of thing
 * that's normally unit-tested directly rather than driven through a browser,
 * so this assignment is implemented as a small, table-driven Playwright
 * test-runner spec against a pure function - still using @playwright/test
 * as the runner, just with no `page` fixture involved.
 *
 * Policy: full refund if cancelled 48+ hours before check-in, no refund
 * within 48 hours of check-in.
 */
function isRefundEligible(checkInDate, cancellationDate) {
  const checkIn = new Date(checkInDate);
  const cancellation = new Date(cancellationDate);

  if (Number.isNaN(checkIn.getTime()) || Number.isNaN(cancellation.getTime())) {
    throw new Error('Invalid date supplied to isRefundEligible');
  }

  const hoursBeforeCheckIn = (checkIn.getTime() - cancellation.getTime()) / (1000 * 60 * 60);
  return hoursBeforeCheckIn >= 48;
}

module.exports = { isRefundEligible };
