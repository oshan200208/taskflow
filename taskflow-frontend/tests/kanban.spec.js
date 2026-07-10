import { test, expect } from '@playwright/test';

test.describe('Kanban Board UI Automation Flows', () => {

  test('should allow user to create and move a task successfully', async ({ page }) => {
    // 1. Browser එකෙන් අපේ React App එකට යනවා
    await page.goto('http://localhost:5173');

    // 2. Input field එක සොයාගෙන ඒකට අලුත් task එකක් type කරනවා
    const taskInputField = page.locator('[data-testid="task-input-field"]');
    await taskInputField.fill('Automated Test Task');

    // 3. Add Task button එක click කරනවා
    const addTaskBtn = page.locator('[data-testid="task-add-btn"]');
    await addTaskBtn.click();

    // 4. VERIFICATION: To Do column එක ඇතුලේ අපි හදපු task එක පේන්න තියෙනවද බලනවා
    const todoColumn = page.locator('[data-testid="column-todo"]');
    await expect(todoColumn).toContainText('Automated Test Task');

    // 5. Task එක ඉදිරියෙන් තියෙන "Move Next" button එක click කරනවා
    const moveBtn = page.locator('[data-testid="move-task-btn"]').first();
    await moveBtn.click();

    // 6. VERIFICATION: දැන් ඒ task එක In Progress column එකට මාරු වෙලාද බලනවා
    const inProgressColumn = page.locator('[data-testid="column-inprogress"]');
    await expect(inProgressColumn).toContainText('Automated Test Task');
  });

});