import { test, expect } from '../fixtures/todomvc-fixture';

test.describe('Editing Todos', () => {
  test('should edit a todo by double-clicking', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add a todo
    await input.fill('Buy milk');
    await input.press('Enter');
    await expect(page.getByText('Buy milk')).toBeVisible();

    // Double-click to enter edit mode
    await page.getByTestId('todo-title').dblclick();
    const editInput = page.getByRole('textbox', { name: 'Edit' });
    await expect(editInput).toBeVisible();
    await expect(editInput).toHaveValue('Buy milk');

    // Change the text and confirm
    await editInput.fill('Buy organic milk');
    await editInput.press('Enter');

    // Verify the updated text
    await expect(page.getByText('Buy organic milk')).toBeVisible();
    await expect(page.getByText('Buy milk')).not.toBeVisible();
  });

  test('should cancel edit on Escape', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add a todo
    await input.fill('Original text');
    await input.press('Enter');

    // Double-click to edit
    await page.getByTestId('todo-title').dblclick();
    const editInput = page.getByRole('textbox', { name: 'Edit' });

    // Change text then press Escape
    await editInput.fill('Changed text');
    await editInput.press('Escape');

    // Verify the original text is preserved
    await expect(page.getByText('Original text')).toBeVisible();
  });

  test('should delete todo when edited to empty text', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add a todo
    await input.fill('To be deleted');
    await input.press('Enter');
    await expect(page.getByText('1 item left')).toBeVisible();

    // Double-click to edit, clear text, and confirm
    await page.getByTestId('todo-title').dblclick();
    const editInput = page.getByRole('textbox', { name: 'Edit' });
    await editInput.fill('');
    await editInput.press('Enter');

    // Verify the todo is removed
    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });
});
