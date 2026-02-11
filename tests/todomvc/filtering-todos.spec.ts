import { test, expect } from '../fixtures/todomvc-fixture';

test.describe('Filtering Todos', () => {
  test.beforeEach(async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add three todos, complete one
    await input.fill('Active item 1');
    await input.press('Enter');
    await input.fill('Active item 2');
    await input.press('Enter');
    await input.fill('Completed item');
    await input.press('Enter');

    // Mark "Completed item" as done
    await page
      .getByRole('listitem')
      .filter({ hasText: 'Completed item' })
      .getByRole('checkbox', { name: 'Toggle Todo' })
      .click();

    await expect(page.getByText('2 items left')).toBeVisible();
  });

  test('should filter active todos', async ({ page }) => {
    // Click the Active filter
    await page.getByRole('link', { name: 'Active' }).click();
    await expect(page).toHaveURL(/#\/active$/);

    // Only active todos should be visible
    await expect(page.getByText('Active item 1')).toBeVisible();
    await expect(page.getByText('Active item 2')).toBeVisible();
    await expect(page.getByText('Completed item')).not.toBeVisible();
  });

  test('should filter completed todos', async ({ page }) => {
    // Click the Completed filter
    await page.getByRole('link', { name: 'Completed' }).click();
    await expect(page).toHaveURL(/#\/completed$/);

    // Only the completed todo should be visible
    await expect(page.getByText('Completed item')).toBeVisible();
    await expect(page.getByText('Active item 1')).not.toBeVisible();
    await expect(page.getByText('Active item 2')).not.toBeVisible();
  });

  test('should show all todos with All filter', async ({ page }) => {
    // First switch to Active, then back to All
    await page.getByRole('link', { name: 'Active' }).click();
    await page.getByRole('link', { name: 'All' }).click();
    await expect(page).toHaveURL(/#\/$/);

    // All todos should be visible
    await expect(page.getByTestId('todo-item')).toHaveCount(3);
    await expect(page.getByText('Active item 1')).toBeVisible();
    await expect(page.getByText('Active item 2')).toBeVisible();
    await expect(page.getByText('Completed item')).toBeVisible();
  });
});
