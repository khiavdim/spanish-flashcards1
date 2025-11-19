import { test, expect } from '@playwright/test';

test.describe('Home Page', () => {
  test('should display welcome message and navigation buttons', async ({ page }) => {
    await page.goto('/');

    // Check for welcome message
    await expect(page.getByRole('heading', { name: /spanish flashcards/i })).toBeVisible();
    await expect(page.getByText(/welcome! choose a mode/i)).toBeVisible();

    // Check for all navigation buttons
    await expect(page.getByRole('button', { name: /study mode/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /quiz mode/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /stats page/i })).toBeVisible();
  });

  test('should navigate to study mode when Study Mode button is clicked', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /study mode/i }).click();

    // Should navigate to category selection page
    await expect(page).toHaveURL('/study');
    await expect(page.getByRole('heading', { name: /select a category/i })).toBeVisible();
  });

  test('should navigate to quiz mode when Quiz Mode button is clicked', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /quiz mode/i }).click();

    // Should navigate to quiz selection page
    await expect(page).toHaveURL('/quiz');
  });

  test('should navigate to stats page when Stats Page button is clicked', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: /stats page/i }).click();

    // Should navigate to stats page
    await expect(page).toHaveURL('/stats');
  });
});

