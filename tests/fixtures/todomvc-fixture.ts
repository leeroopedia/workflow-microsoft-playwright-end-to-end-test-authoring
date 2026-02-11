import { test as base, expect } from '@playwright/test';

/**
 * Custom test fixture that navigates to the TodoMVC demo app before each test.
 *
 * Usage:
 *   import { test, expect } from '../fixtures/todomvc-fixture';
 *
 *   test('my test', async ({ page, todoApp }) => {
 *     // page is already on the TodoMVC page
 *     // todoApp provides the base URL
 *   });
 */

const TODOMVC_URL = 'https://demo.playwright.dev/todomvc';

export { expect };

export const test = base.extend<{
  todoApp: { url: string };
}>({
  todoApp: async ({}, use) => {
    await use({ url: TODOMVC_URL });
  },

  page: async ({ page }, use) => {
    await page.goto(TODOMVC_URL);
    await use(page);
  },
});
