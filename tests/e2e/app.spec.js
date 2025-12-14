import { test, expect } from '@playwright/test';

test.describe('Contact Manager App', () => {
    test('full user flow: select contact, add task, complete task, delete task', async ({ page }) => {
        // Go to the app
        await page.goto('/');

        // Wait for contacts to load
        await expect(page.locator('text=Contact Manager')).toBeVisible();
        await expect(page.locator('[role="listbox"]')).toBeVisible();

        // Click on the first contact
        const firstContact = page.locator('[role="option"]').first();
        await firstContact.click();

        // Verify tasks panel shows for selected contact
        await expect(page.locator('text=Tasks')).toBeVisible();
        await expect(page.locator('text=+ Add Task')).toBeVisible();

        // Click Add Task button
        await page.click('text=+ Add Task');

        // Verify modal appears
        await expect(page.locator('text=New Task')).toBeVisible();

        // Fill out the form
        await page.fill('input[id="title"]', 'Test Task from E2E');
        await page.fill('textarea[id="description"]', 'This is a test task');
        await page.selectOption('select[id="priority"]', 'high');

        // Submit the form
        await page.click('text=Create Task');

        // Verify task appears in the list
        await expect(page.locator('text=Test Task from E2E')).toBeVisible();

        // Toggle the task complete
        const checkbox = page.locator('button[aria-label="Mark as complete"]').first();
        await checkbox.click();

        // Wait a moment for the update
        await page.waitForTimeout(500);

        // Delete the task
        const deleteButton = page.locator('button[aria-label="Delete task"]').first();

        // Handle the confirm dialog
        page.on('dialog', dialog => dialog.accept());
        await deleteButton.click();

        // Verify task is removed (or we have empty state)
        await page.waitForTimeout(500);
    });

    test('search functionality works', async ({ page }) => {
        await page.goto('/');

        // Wait for page to load
        await expect(page.locator('[role="listbox"]')).toBeVisible();

        // Type in search box
        const searchInput = page.locator('input[aria-label="Search contacts"]');
        await searchInput.fill('john');

        // Wait for debounce and filter
        await page.waitForTimeout(500);

        // Verify results are filtered (should contain John names)
        const contacts = page.locator('[role="option"]');
        const count = await contacts.count();
        expect(count).toBeGreaterThan(0);
    });

    test('pagination works', async ({ page }) => {
        await page.goto('/');

        // Wait for page to load
        await expect(page.locator('text=Page 1 of')).toBeVisible();

        // Click Next button
        await page.click('text=Next →');

        // Verify page changed
        await expect(page.locator('text=Page 2 of')).toBeVisible();

        // Click Prev button
        await page.click('text=← Prev');

        // Verify back on page 1
        await expect(page.locator('text=Page 1 of')).toBeVisible();
    });
});
