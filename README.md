# Playwright Assignments 2–12 (WORK IN PROGRESS — partial delivery)

This zip is a **snapshot mid-build**. Assignments 2–8 are complete and
runnable. Assignments 9–12 are partially done (see status table). The next
delivery will complete everything and replace this README with the full
version.

## Setup

```bash
npm install
npx playwright install
```

## Running

Each assignment is its own Playwright **project** (own test folder + own
target site), all sharing one `playwright.config.js`.

```bash
npm run test:a2    # Assignment 2
npm run test:a3    # Assignment 3
npm run test:a4    # Assignment 4
npm run test:a5    # Assignment 5
npm run test:a6    # Assignment 6
npm run test:a7    # Assignment 7
npm run test:a8    # Assignment 8
npm run report     # open the HTML report after any run
```

(`test:a9` through `test:a12` are wired into `package.json` / config already
but their spec files aren't finished yet — running them now will find 0 or
partial tests.)

## Status & site mapping

| # | Assignment | Site under test | Status |
|---|---|---|---|
| 2 | Complex Form + Validation | https://demoqa.com/automation-practice-form | ✅ Done — `pages/assignment2`, `tests/assignment2`, `testdata/assignment2` |
| 3 | Popup/Child Window + Edge Case + Refactor | https://the-internet.herokuapp.com | ✅ Done — `pages/assignment3`, `tests/assignment3` |
| 4 | Form / Search / Cart / Filter / Navigation (5 scenarios) | https://automationexercise.com | ✅ Done — `pages/assignment4`, `tests/assignment4`, `testdata/assignment4` |
| 5 | Refactor of Assignment 4 (locators + stability) | https://automationexercise.com | ✅ Done — `pages/assignment5`, `tests/assignment5` (incl. `REFACTOR-NOTES.md`) |
| 6 | Alerts / Frames / Visibility Assertions | https://the-internet.herokuapp.com | ✅ Done — `pages/assignment6`, `tests/assignment6` |
| 7 | File Upload (extends Assignment 4 Contact Us) | https://automationexercise.com | ✅ Done — `tests/assignment7`, `testdata/assignment7` |
| 8 | UI Table Data vs Expected JSON | https://the-internet.herokuapp.com/tables | ✅ Done — `pages/assignment8`, `tests/assignment8`, `testdata/assignment8` |
| 9 | Booking Flow + Refund Eligibility | https://automationintesting.online | 🔶 Partial — `pages/assignment9/BookingPage.js` and `utils/refundPolicy.js` exist; **spec files not yet written** |
| 10 | API Mocking (sandbox banner, cross-user booking) | local fixture app (to be built) | ⬜ Not started |
| 11 | POM Conversion (before/after) | https://the-internet.herokuapp.com | ⬜ Not started |
| 12 | Framework Concepts (tags, retries, reporting) + AI usage doc | https://automationexercise.com | ⬜ Not started |
| — | Root README with full assignment↔site map | — | ⬜ Not started (this file is the placeholder) |

## What's already solid in this snapshot

- **Page Object Model** throughout — every assignment's locators/actions live
  in `pages/assignmentN/*.js`, tests only orchestrate + assert.
- **JSON-driven test data** in `testdata/assignmentN/*.json` wherever the
  assignment called for it.
- Positive **and** negative cases in every finished spec, 3+ assertions per
  scenario.
- No `page.waitForTimeout()` hard waits anywhere — real `waitFor`/auto-retrying
  `expect()` throughout, called out explicitly in Assignment 3 and 5.
- One shared `playwright.config.js` with a project-per-assignment/baseURL
  setup, HTML reporting, and a `webServer` entry pre-wired for Assignment 10.

I'll follow up with the completed Assignments 9–12, a working API-mocking
fixture app, and the full top-level README.
# PlaywrightAssignmentDhruvi

---

## Assignments 9–12 (added)

| Assignment | Folder(s) | Run |
|---|---|---|
| 9 – Booking flow + refund eligibility | `tests/assignment9`, `pages/assignment9`, `utils/refundPolicy.js` | `npm run test:a9` |
| 10 – API mocking (sandbox banner, cross-user 403) | `tests/assignment10` (local fixture `server.js` auto-started), `pages/assignment10` | `npm run test:a10` |
| 11 – POM conversion (before/after) | `tests/assignment11/before`, `tests/assignment11/after`, `pages/assignment11/after` | `npm run test:a11-before` / `test:a11-after` |
| 12 – Framework concepts, stability, AI governance | `tests/assignment12`, `pages/assignment12` | `npm run test:a12`, `test:smoke`, `test:regression` |

Assignment 12 coverage: search, cart, category filtering, login validation; baseURL from config,
`@smoke`/`@regression` tags, `fullyParallel`, `retries: 1`, HTML report (`npm run report`),
strong locators + explicit waits, and the AI-generated-vs-corrected comparison documented at the
bottom of `tests/assignment12/framework.spec.js`.

Notes
- Assignment 9 booking tests hit a live third-party demo site (automationintesting.online), whose UI can change; update locators in `pages/assignment9/BookingPage.js` if needed.
- Assignment 12's valid-login test creates its own throwaway user via the site's API and deletes it afterwards, so no real credentials are stored in the repo.
- Config fix: the `assignment2` project now points at `tests/assignment1and2`.
