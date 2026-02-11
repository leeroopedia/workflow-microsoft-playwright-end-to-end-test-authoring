import { test, expect } from '../fixtures/todomvc-fixture';

test.describe('Completing Todos', () => {
  test('should complete a single todo', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add a todo
    await input.fill('Buy groceries');
    await input.press('Enter');
    await expect(page.getByText('1 item left')).toBeVisible();

    // Click the toggle checkbox
    await page.getByRole('checkbox', { name: 'Toggle Todo' }).click();

    // Verify the todo is marked as completed
    await expect(page.getByRole('checkbox', { name: 'Toggle Todo' })).toBeChecked();
    await expect(page.getByText('0 items left')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Clear completed' })).toBeVisible();
  });

  test('should uncomplete a completed todo', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add and complete a todo
    await input.fill('Buy groceries');
    await input.press('Enter');
    await page.getByRole('checkbox', { name: 'Toggle Todo' }).click();
    await expect(page.getByText('0 items left')).toBeVisible();

    // Uncheck the checkbox
    await page.getByRole('checkbox', { name: 'Toggle Todo' }).click();

    // Verify the todo is no longer completed
    await expect(page.getByRole('checkbox', { name: 'Toggle Todo' })).not.toBeChecked();
    await expect(page.getByText('1 item left')).toBeVisible();
  });

  test('should clear completed todos', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add two todos
    await input.fill('Task one');
    await input.press('Enter');
    await input.fill('Task two');
    await input.press('Enter');
    await expect(page.getByText('2 items left')).toBeVisible();

    // Complete the first todo
    await page
      .getByRole('listitem')
      .filter({ hasText: 'Task one' })
      .getByRole('checkbox', { name: 'Toggle Todo' })
      .click();
    await expect(page.getByText('1 item left')).toBeVisible();

    // Clear completed
    await page.getByRole('button', { name: 'Clear completed' }).click();

    // Verify only the active todo remains
    await expect(page.getByTestId('todo-item')).toHaveCount(1);
    await expect(page.getByText('Task two')).toBeVisible();
    await expect(page.getByText('Task one')).not.toBeVisible();
  });
});
