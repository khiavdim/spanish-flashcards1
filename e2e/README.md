# E2E Tests with Playwright

This directory contains end-to-end tests for the Spanish Flashcards application.

## Test Files

- `home-page.spec.ts` - Tests for the home page navigation
- `category-selection.spec.ts` - Tests for category selection functionality
- `flashcard-study.spec.ts` - Tests for the flashcard study flow (flip, buttons, navigation)
- `study-complete.spec.ts` - Tests for the study completion page

## Running Tests

### Run all tests
```bash
npm run test:e2e
```

### Run tests in UI mode (interactive)
```bash
npm run test:e2e:ui
```

### Run tests in headed mode (see browser)
```bash
npm run test:e2e:headed
```

### Run a specific test file
```bash
npx playwright test e2e/home-page.spec.ts
```

### Run tests in debug mode
```bash
npx playwright test --debug
```

## Test Coverage

The E2E tests cover:

1. **Home Page**
   - Display of welcome message and navigation buttons
   - Navigation to Study Mode, Quiz Mode, and Stats Page

2. **Category Selection**
   - Display of all three categories (Animals, Food, Verbs)
   - Navigation to study page for each category
   - Back button functionality

3. **Flashcard Study Flow**
   - Initial display of Spanish word
   - Card flip functionality
   - Right/Wrong buttons appearing after flip
   - Navigation through all cards
   - Tracking of incorrect answers
   - Progress indicator

4. **Study Complete Page**
   - Display of completion message and statistics
   - Correct statistics for all correct/incorrect answers
   - Navigation options (Study Another Category, Back to Home)

## Configuration

Tests are configured in `playwright.config.ts`. The configuration:
- Automatically starts the dev server before tests
- Uses Chromium browser
- Sets base URL to `http://localhost:5173`
- Generates HTML reports on failure

