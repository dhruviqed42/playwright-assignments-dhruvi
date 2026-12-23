# Assignment 5 - Refactor Notes

Refactor target: the Assignment 4 (Day 4) `SearchPage` / `CartPage` objects
and their specs. Site is unchanged: https://automationexercise.com

## Part 1 - Locator replacements (5+)

| # | Before (Assignment 4)                          | After (Assignment 5)                                              |
|---|-------------------------------------------------|---------------------------------------------------------------------|
| 1 | `page.locator('#search_product')`               | `page.getByPlaceholder('Search Product')`                          |
| 2 | `card.getByText('Add to cart')`                  | `card.getByRole('link', { name: 'Add to cart' })`                   |
| 3 | `page.locator('.productinfo p')` for names        | Kept as a scoped fallback, but reads are done via `card.getByRole` where an accessible role exists (see file comments for the one case with no accessible name) |
| 4 | Re-declaring `continueShoppingButton` per test   | Reused a single `getByRole('button', { name: 'Continue Shopping' })` from the page object (removes duplication) |
| 5 | `page.locator('.cart_quantity button')`          | `page.getByRole('button', { name: /^\d+$/ })`                       |
| 6 | No locator for the "Added!" modal at all         | `page.getByText('Added!')` added, used as an explicit gate          |

`#submit_search` was intentionally **left as a CSS id locator** - it's an
icon-only `<button>` with no visible text, `aria-label`, or `title`, so there
is no accessible-role locator available. This is called out in the page
object's comments rather than silently left unexplained.

## Part 2 - Stability fixes

**Flaky step 1: hovering before the card has settled.**
`card.hover()` was called immediately without confirming the card was
actually rendered/stable. Fixed by adding `await card.waitFor({ state:
'visible' })` before the hover.

**Flaky step 2: dismissing the "Added to cart" modal too early.**
`continueShoppingButton.click()` was called right after the "Add to cart"
click, which occasionally raced the modal's animation-in and missed the
click. Fixed by waiting for `page.getByText('Added!')` to be visible first -
this is also the "add a visibility assertion in the flow" requirement.

**Waits:** no `page.waitForTimeout()` (hard wait) is used anywhere in the
refactored flow. All waits are on real conditions (`waitFor`, or Playwright's
auto-retrying `expect(...)`).

**Assertion-based validation:** every scenario ends on a concrete `expect(...)`
against DOM state (row counts, quantities, visibility) rather than assuming
success from the absence of an error.
