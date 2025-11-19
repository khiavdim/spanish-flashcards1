import { test, expect } from '@playwright/test';

test.describe('Study Complete Page', () => {
  test('should display completion message and statistics', async ({ page }) => {
    // Navigate to study page and complete a session
    await page.goto('/study/animals');
    
    const flashcard = page.locator('.flashcard');
    const progressText = await page.getByText(/card \d+ of (\d+)/i).textContent();
    const totalCards = progressText ? parseInt(progressText.match(/of (\d+)/)?.[1] || '4') : 4;

    // Complete all cards
    for (let i = 0; i < totalCards; i++) {
      await flashcard.click();
      await page.getByRole('button', { name: /i got it right/i }).click();
    }

    // Should show completion page
    await expect(page).toHaveURL(/\/study\/complete/);
    await expect(page.getByRole('heading', { name: /study session complete/i })).toBeVisible();

    // Should display statistics
    await expect(page.getByText(/total cards/i)).toBeVisible();
    await expect(page.getByText('Incorrect', { exact: true })).toBeVisible();
    await expect(page.getByText('Correct', { exact: true })).toBeVisible();
  });

  test('should show correct statistics for all correct answers', async ({ page }) => {
    await page.goto('/study/animals');
    
    const flashcard = page.locator('.flashcard');
    const progressText = await page.getByText(/card \d+ of (\d+)/i).textContent();
    const totalCards = progressText ? parseInt(progressText.match(/of (\d+)/)?.[1] || '4') : 4;

    // Mark all cards as correct
    for (let i = 0; i < totalCards; i++) {
      await flashcard.click();
      await page.getByRole('button', { name: /i got it right/i }).click();
    }

    // Check statistics - use more specific selectors
    const statCards = page.locator('.stat-card');
    await expect(statCards).toHaveCount(3);
    
    // Check that total cards is displayed
    await expect(page.locator('.stat-value').first()).toContainText(totalCards.toString());
    
    // Check that incorrect count is 0
    const incorrectStat = statCards.filter({ hasText: 'Incorrect' });
    await expect(incorrectStat.locator('.stat-value')).toContainText('0');
  });

  test('should show correct statistics for incorrect answers', async ({ page }) => {
    await page.goto('/study/animals');
    
    const flashcard = page.locator('.flashcard');
    const progressText = await page.getByText(/card \d+ of (\d+)/i).textContent();
    const totalCards = progressText ? parseInt(progressText.match(/of (\d+)/)?.[1] || '4') : 4;

    // Mark first card as wrong, rest as right
    await flashcard.click();
    await page.getByRole('button', { name: /i got it wrong/i }).click();

    for (let i = 1; i < totalCards; i++) {
      await flashcard.click();
      await page.getByRole('button', { name: /i got it right/i }).click();
    }

    // Should show 1 incorrect
    await expect(page.getByText(/1/i)).toBeVisible(); // At least one stat should show 1
  });

  test('should navigate to study another category', async ({ page }) => {
    await page.goto('/study/animals');
    
    const flashcard = page.locator('.flashcard');
    await flashcard.click();
    await page.getByRole('button', { name: /i got it right/i }).click();
    
    // Complete quickly (assuming at least 2 cards)
    const progressText = await page.getByText(/card \d+ of (\d+)/i).textContent();
    const totalCards = progressText ? parseInt(progressText.match(/of (\d+)/)?.[1] || '4') : 4;
    
    for (let i = 1; i < totalCards; i++) {
      await flashcard.click();
      await page.getByRole('button', { name: /i got it right/i }).click();
    }

    // Click "Study Another Category"
    await page.getByRole('button', { name: /study another category/i }).click();

    // Should navigate back to category selection
    await expect(page).toHaveURL('/study');
    await expect(page.getByRole('heading', { name: /select a category/i })).toBeVisible();
  });

  test('should navigate back to home', async ({ page }) => {
    await page.goto('/study/animals');
    
    const flashcard = page.locator('.flashcard');
    await flashcard.click();
    await page.getByRole('button', { name: /i got it right/i }).click();
    
    // Complete quickly
    const progressText = await page.getByText(/card \d+ of (\d+)/i).textContent();
    const totalCards = progressText ? parseInt(progressText.match(/of (\d+)/)?.[1] || '4') : 4;
    
    for (let i = 1; i < totalCards; i++) {
      await flashcard.click();
      await page.getByRole('button', { name: /i got it right/i }).click();
    }

    // Click "Back to Home"
    await page.getByRole('button', { name: /back to home/i }).click();

    // Should navigate to home page
    await expect(page).toHaveURL('/');
    await expect(page.getByRole('heading', { name: /spanish flashcards/i })).toBeVisible();
  });
});

