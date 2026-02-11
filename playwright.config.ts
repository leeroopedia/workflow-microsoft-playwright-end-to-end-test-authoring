import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright Test configuration.
 *
 * Defines global settings, browser projects, and reporter options.
 * See https://playwright.dev/docs/test-configuration for full reference.
 */
export default defineConfig({
  testDir: './tests',

  /* Maximum time one test can run for */
  timeout: 30_000,

  /* Assertion-specific timeout */
  expect: {
    timeout: 5_000,
  },

  /* Fail the build on CI if test.only is left in the source */
  forbidOnly: !!process.env.CI,

  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,

  /* Limit parallel workers on CI for stability */
  workers: process.env.CI ? 1 : undefined,

  /* Reporter configuration */
  reporter: [
    ['html', { open: 'never' }],
    ['list'],
  ],

  /* Shared settings for all projects */
  use: {
    /* Collect trace on first retry for debugging failures */
    trace: 'on-first-retry',

    /* Capture screenshot only on failure */
    screenshot: 'only-on-failure',

    /* Base URL for relative page.goto() calls */
    baseURL: process.env.BASE_URL,
  },

  /* Browser projects — tests run in all three engines */
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
      },
    },
    {
      name: 'firefox',
      use: {
        ...devices['Desktop Firefox'],
      },
    },
    {
      name: 'webkit',
      use: {
        ...devices['Desktop Safari'],
      },
    },
  ],
});
