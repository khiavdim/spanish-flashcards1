import { test, expect } from '@playwright/test';

test.describe('Category Selection Page', () => {
  test('should display all three categories', async ({ page }) => {
    await page.goto('/study');

    // Check for page title
    await expect(page.getByRole('heading', { name: /select a category/i })).toBeVisible();

    // Check for all three categories
    await expect(page.getByRole('button', { name: /animals/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /food/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /verbs/i })).toBeVisible();
  });

  test('should navigate to study page when Animals category is selected', async ({ page }) => {
    await page.goto('/study');

    await page.getByRole('button', { name: /animals/i }).click();

    // Should navigate to study page for animals category
    await expect(page).toHaveURL('/study/animals');
    await expect(page.getByText(/card \d+ of \d+/i)).toBeVisible();
  });

  test('should navigate to study page when Food category is selected', async ({ page }) => {
    await page.goto('/study');

    await page.getByRole('button', { name: /food/i }).click();

    // Should navigate to study page for food category
    await expect(page).toHaveURL('/study/food');
    await expect(page.getByText(/card \d+ of \d+/i)).toBeVisible();
  });

  test('should navigate to study page when Verbs category is selected', async ({ page }) => {
    await page.goto('/study');

    await page.getByRole('button', { name: /verbs/i }).click();

    // Should navigate to study page for verbs category
    await expect(page).toHaveURL('/study/verbs');
    await expect(page.getByText(/card \d+ of \d+/i)).toBeVisible();
  });

  test('should navigate back to home when Back button is clicked', async ({ page }) => {
    await page.goto('/study');

    await page.getByRole('button', { name: /back to home/i }).click();

    // Should navigate back to home page
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: /spanish flashcards/i })).toBeVisible();
  });
});

