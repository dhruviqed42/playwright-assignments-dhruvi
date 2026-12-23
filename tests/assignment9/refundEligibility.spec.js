// @ts-check
/**
 * ============================================================================
 * ASSIGNMENT 9 – Part 2: Refund Eligibility Check (30m)
 * ============================================================================
 *
 * Business rule: a guest is eligible for a full refund only if they cancel at
 * least 48 hours before their check-in date/time. Cancellations within 48 h
 * receive no refund.
 *
 * This spec is a pure-logic unit-test run through @playwright/test's runner.
 * No browser page is launched (we deliberately avoid injecting the `page`
 * fixture). This is the correct approach when the feature-under-test is
 * business logic that lives server-side / in a JS module – testing it through
 * a UI would add fragility without adding coverage.
 *
 * The table-driven approach covers:
 *   ✓ Early cancellation (72 h before) → eligible
 *   ✓ Boundary case (exactly 48 h before) → eligible
 *   ✓ Late cancellation (24 h before) → not eligible
 *   ✓ Same-time as check-in → not eligible
 *   ✓ After check-in → not eligible
 *   ✓ Invalid date inputs → throws an error (negative / error path)
 */

const { test, expect } = require('@playwright/test');
const { isRefundEligible } = require('../../utils/refundPolicy');
const bookingData = require('../../testdata/assignment9/bookingData.json');

test.describe('Assignment 9 / Part 2: Refund Eligibility Check', () => {
  // ── Table-driven happy + boundary paths ────────────────────────────────────
  for (const testCase of bookingData.refundCases) {
    test(`[Rule] ${testCase.description}`, () => {
      const result = isRefundEligible(testCase.checkIn, testCase.cancellation);
      expect(result).toBe(testCase.expectedEligible);
    });
  }

  // ── Error paths ────────────────────────────────────────────────────────────
  test('[Negative] Throws when checkIn date is not a valid date string', () => {
    expect(() => isRefundEligible('not-a-date', '2025-12-17T14:00:00')).toThrow();
  });

  test('[Negative] Throws when cancellation date is not a valid date string', () => {
    expect(() => isRefundEligible('2025-12-20T14:00:00', 'also-not-a-date')).toThrow();
  });

  test('[Negative] Throws when both dates are invalid', () => {
    expect(() => isRefundEligible('bad', 'worse')).toThrow();
  });

  // ── Edge cases ─────────────────────────────────────────────────────────────
  test('[Edge] One millisecond before 48 h threshold → not eligible', () => {
    const checkIn = '2025-12-20T14:00:00.000';
    // 48 h - 1 ms before check-in
    const cancellation = new Date(new Date(checkIn).getTime() - 48 * 60 * 60 * 1000 + 1).toISOString();
    expect(isRefundEligible(checkIn, cancellation)).toBe(false);
  });

  test('[Edge] One millisecond after 48 h threshold → eligible', () => {
    const checkIn = '2025-12-20T14:00:00.000';
    // 48 h + 1 ms before check-in (more than 48 h ahead)
    const cancellation = new Date(new Date(checkIn).getTime() - 48 * 60 * 60 * 1000 - 1).toISOString();
    expect(isRefundEligible(checkIn, cancellation)).toBe(true);
  });

  test('[Edge] ISO string with timezone offset is parsed correctly', () => {
    // 2025-12-18T10:00:00+00:00 is exactly 52 h before 2025-12-20T14:00:00Z → eligible
    const result = isRefundEligible('2025-12-20T14:00:00Z', '2025-12-18T10:00:00+00:00');
    expect(result).toBe(true);
  });
});
