// @ts-check
const { defineConfig, devices } = require('@playwright/test');

/**
 * ============================================================================
 * ONE CONFIG, MANY ASSIGNMENTS
 * ============================================================================
 * Every assignment gets its own Playwright "project" so it can have its own
 * testDir AND its own baseURL (each assignment intentionally targets a
 * different public demo site). Run a single assignment with:
 *
 *   npx playwright test --project=assignment4
 *
 * ...or use the npm scripts in package.json (npm run test:a4, etc).
 * Running `npm test` / `npx playwright test` with no --project runs ALL of
 * them back to back.
 *
 * See README.md for the full assignment -> site -> folder mapping.
 * ============================================================================
 */
module.exports = defineConfig({
  timeout: 45 * 1000,
  expect: {
    timeout: 8000,
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 4 : undefined, // parallel execution locally = CPU-based default

  reporter: [
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
    ['list'],
  ],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    headless: true,
    actionTimeout: 10000,
  },

  projects: [
    {
      // Assignment 2: Complex form, dropdowns, radios, validation
      name: 'assignment2',
      testDir: './tests/assignment1and2',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://demoqa.com' },
    },
    {
      // Assignment 3: Popup/child window handling + edge cases (delayed load, conditional enable)
      name: 'assignment3',
      testDir: './tests/assignment3',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://the-internet.herokuapp.com' },
    },
    {
      // Assignment 4: Real project-style flows - form, search, cart, filtering, navigation
      name: 'assignment4',
      testDir: './tests/assignment4',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://automationexercise.com' },
    },
    {
      // Assignment 5: Locator + stability refactor of the Assignment 4 flows (same site)
      name: 'assignment5',
      testDir: './tests/assignment5',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://automationexercise.com' },
    },
    {
      // Assignment 6: Alerts, iframes, visibility assertions
      name: 'assignment6',
      testDir: './tests/assignment6',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://the-internet.herokuapp.com' },
    },
    {
      // Assignment 7: Assignment 4's Contact Us form, extended with real file upload
      name: 'assignment7',
      testDir: './tests/assignment7',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://automationexercise.com' },
    },
    {
      // Assignment 8: Validate rendered UI table data against an expected JSON data set
      name: 'assignment8',
      testDir: './tests/assignment8',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://the-internet.herokuapp.com' },
    },
    {
      // Assignment 9: Full booking flow (Restful-Booker-Platform demo) + refund-eligibility logic
      name: 'assignment9',
      testDir: './tests/assignment9',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://automationintesting.online' },
    },
    {
      // Assignment 10: API mocking - local fixture app started by webServer below
      name: 'assignment10',
      testDir: './tests/assignment10',
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:4173' },
    },
    {
      // Assignment 11 Part 1: raw / non-POM "before" scripts (for the conversion exercise)
      name: 'assignment11-before',
      testDir: './tests/assignment11/before',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://the-internet.herokuapp.com' },
    },
    {
      // Assignment 11 Part 2: refactored Page-Object-Model "after" scripts
      name: 'assignment11-after',
      testDir: './tests/assignment11/after',
      use: { ...devices['Desktop Chrome'], baseURL: 'https://the-internet.herokuapp.com' },
    },
    {
      // Assignment 12: framework concepts - tags, retries, config baseURL, reporting
      name: 'assignment12',
      testDir: './tests/assignment12',
      retries: 1, // explicit retry-logic demo, independent of the global CI-only setting above
      use: { ...devices['Desktop Chrome'], baseURL: 'https://automationexercise.com' },
    },
  ],

  // Only spins up for assignment10 (`npx playwright test --project=assignment10`).
  // Playwright ignores this if the port is already serving, and other projects
  // never hit localhost so it doesn't affect them.
  webServer: {
    command: 'node tests/assignment10/server.js',
    url: 'http://localhost:4173/health',
    reuseExistingServer: !process.env.CI,
    timeout: 10 * 1000,
  },
});
