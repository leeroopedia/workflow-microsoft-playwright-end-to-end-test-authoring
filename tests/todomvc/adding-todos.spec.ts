import { test, expect } from '../fixtures/todomvc-fixture';

test.describe('Adding Todos', () => {
  test('should add a single todo', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Verify the input is visible
    await expect(input).toBeVisible();

    // Type a todo and press Enter
    await input.fill('Buy groceries');
    await expect(input).toHaveValue('Buy groceries');
    await input.press('Enter');

    // Verify the todo appears and input is cleared
    await expect(page.getByText('Buy groceries')).toBeVisible();
    await expect(input).toHaveValue('');
    await expect(page.getByText('1 item left')).toBeVisible();
  });

  test('should add multiple todos', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add first todo
    await input.fill('Buy milk');
    await input.press('Enter');
    await expect(page.getByText('Buy milk')).toBeVisible();
    await expect(page.getByText('1 item left')).toBeVisible();

    // Add second todo
    await input.fill('Walk the dog');
    await input.press('Enter');
    await expect(page.getByText('Walk the dog')).toBeVisible();
    await expect(page.getByText('2 items left')).toBeVisible();

    // Add third todo
    await input.fill('Finish report');
    await input.press('Enter');
    await expect(page.getByText('Finish report')).toBeVisible();
    await expect(page.getByText('3 items left')).toBeVisible();
  });

  test('should not add empty todos', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Press Enter with empty input
    await input.press('Enter');

    // Verify no todo items are created
    await expect(page.getByTestId('todo-item')).toHaveCount(0);
  });

  test('should trim whitespace from todo text', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'What needs to be done?' });

    // Add a todo with leading/trailing spaces
    await input.fill('   Clean the house   ');
    await input.press('Enter');

    // Verify the todo text is trimmed
    await expect(page.getByTestId('todo-title')).toHaveText('Clean the house');
  });
});
