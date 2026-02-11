import { test, expect } from '../fixtures/todomvc-fixture';

test.describe('Deleting Todos', () => {
  test('should delete a single todo', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add a todo
    await input.fill('Task to delete');
    await input.press('Enter');
    await expect(page.getByText('Task to delete')).toBeVisible();

    // Hover to reveal the delete button, then click it
    await page.getByTestId('todo-item').hover();
    await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible();
    await page.getByRole('button', { name: 'Delete' }).click();

    // Verify the todo is removed
    await expect(page.getByText('Task to delete')).not.toBeVisible();
    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });

  test('should delete one todo from a list of multiple', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add three todos
    await input.fill('First task');
    await input.press('Enter');
    await input.fill('Second task');
    await input.press('Enter');
    await input.fill('Third task');
    await input.press('Enter');
    await expect(page.getByText('3 items left')).toBeVisible();

    // Delete the second todo
    const secondItem = page.getByRole('listitem').filter({ hasText: 'Second task' });
    await secondItem.hover();
    await secondItem.getByRole('button', { name: 'Delete' }).click();

    // Verify the second todo is gone, others remain
    await expect(page.getByText('Second task')).not.toBeVisible();
    await expect(page.getByText('First task')).toBeVisible();
    await expect(page.getByText('Third task')).toBeVisible();
    await expect(page.getByText('2 items left')).toBeVisible();
  });
});
