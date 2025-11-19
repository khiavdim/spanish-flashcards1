import { test, expect } from '@playwright/test';

test.describe('Flashcard Study Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to a category study page
    await page.goto('/study/animals');
  });

  test('should display flashcard with Spanish word initially', async ({ page }) => {
    // Check that progress indicator is visible
    await expect(page.getByText(/card \d+ of \d+/i)).toBeVisible();

    // Check that flashcard is visible (Spanish side should be showing)
    const flashcard = page.locator('.flashcard');
    await expect(flashcard).toBeVisible();

    // Spanish word should be visible (checking for common Spanish words from our data)
    const spanishText = page.locator('.flashcard-front h2');
    await expect(spanishText).toBeVisible();
    
    // Should show hint text
    await expect(page.getByText(/click to reveal translation/i)).toBeVisible();
  });

  test('should flip card when clicked to show English translation', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Initially not flipped
    await expect(flashcard).not.toHaveClass(/flipped/);

    // Click the flashcard to flip it
    await flashcard.click();

    // Card should now be flipped
    await expect(flashcard).toHaveClass(/flipped/);

    // English translation should be visible
    const englishText = page.locator('.flashcard-back h2');
    await expect(englishText).toBeVisible();
  });

  test('should show Right and Wrong buttons after flipping', async ({ page }) => {
    const flashcard = page.locator('.flashcard');

    // Buttons should not be visible initially
    await expect(page.getByRole('button', { name: /i got it right/i })).not.toBeVisible();
    await expect(page.getByRole('button', { name: /i got it wrong/i })).not.toBeVisible();

    // Flip the card
    await flashcard.click();

    // Wait for buttons to appear (they have animation)
    await expect(page.getByRole('button', { name: /i got it right/i })).toBeVisible({ timeout: 2000 });
    await expect(page.getByRole('button', { name: /i got it wrong/i })).toBeVisible();
  });

  test('should move to next card when Right button is clicked', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    const progressLocator = page.locator('.progress');
    
    // Get initial card number
    const progressText = await progressLocator.textContent();
    const initialCardNumber = progressText ? parseInt(progressText.match(/card (\d+)/)?.[1] || '1') : 1;

    // Flip and click right
    await flashcard.click();
    await page.getByRole('button', { name: /i got it right/i }).click();

    // Wait for progress to update (should show next card number)
    await expect(progressLocator).toContainText(new RegExp(`card ${initialCardNumber + 1}`, 'i'), { timeout: 3000 });
    
    // Verify card is reset (not flipped)
    await expect(flashcard).not.toHaveClass(/flipped/);
  });

  test('should move to next card when Wrong button is clicked', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    const progressLocator = page.locator('.progress');
    
    // Get initial card number
    const progressText = await progressLocator.textContent();
    const initialCardNumber = progressText ? parseInt(progressText.match(/card (\d+)/)?.[1] || '1') : 1;

    // Flip and click wrong
    await flashcard.click();
    await page.getByRole('button', { name: /i got it wrong/i }).click();

    // Wait for progress to update (should show next card number)
    await expect(progressLocator).toContainText(new RegExp(`card ${initialCardNumber + 1}`, 'i'), { timeout: 3000 });
    
    // Verify card is reset (not flipped)
    await expect(flashcard).not.toHaveClass(/flipped/);
  });

  test('should navigate through all cards in category', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Get total number of cards
    const progressText = await page.getByText(/card \d+ of (\d+)/i).textContent();
    const totalCards = progressText ? parseInt(progressText.match(/of (\d+)/)?.[1] || '4') : 4;

    // Go through all cards
    for (let i = 0; i < totalCards; i++) {
      // Flip card
      await flashcard.click();
      
      // Verify buttons appear
      await expect(page.getByRole('button', { name: /i got it right/i })).toBeVisible();
      
      // Click right to move to next card
      await page.getByRole('button', { name: /i got it right/i }).click();
      
      // Wait for card to reset (if not last card)
      if (i < totalCards - 1) {
        await expect(flashcard).not.toHaveClass(/flipped/);
      }
    }

    // Should navigate to completion page after all cards
    await expect(page).toHaveURL(/\/study\/complete/);
  });

  test('should track incorrect answers', async ({ page }) => {
    const flashcard = page.locator('.flashcard');
    
    // Get total number of cards
    const progressText = await page.getByText(/card \d+ of (\d+)/i).textContent();
    const totalCards = progressText ? parseInt(progressText.match(/of (\d+)/)?.[1] || '4') : 4;

    // Mark first card as wrong
    await flashcard.click();
    await page.getByRole('button', { name: /i got it wrong/i }).click();

    // Mark remaining cards as right
    for (let i = 1; i < totalCards; i++) {
      await flashcard.click();
      await page.getByRole('button', { name: /i got it right/i }).click();
    }

    // Should show completion page with incorrect count
    await expect(page).toHaveURL(/\/study\/complete/);
    await expect(page.getByText(/incorrect/i)).toBeVisible();
  });

  test('should navigate back to category selection', async ({ page }) => {
    await page.getByRole('button', { name: /back/i }).click();

    // Should navigate back to category selection
    await expect(page).toHaveURL('/study');
    await expect(page.getByRole('heading', { name: /select a category/i })).toBeVisible();
  });
});

