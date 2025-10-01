import { test, expect } from '@playwright/test';

test.describe('Movies App Search', () => {
  test('should find Garfield movie when searching', async ({ page }) => {
    // Navigate to the movies app
    await page.goto('https://debs-obrien.github.io/playwright-movies-app');
    
    // Search for Garfield
    await page.getByRole('textbox', { name: 'Search Input' }).fill('Garfield');
    await page.getByRole('textbox', { name: 'Search Input' }).press('Enter');
    
    // Verify search results
    await expect(page).toHaveURL(/.*\/search\?searchTerm=Garfield/);
    await expect(page.getByRole('heading', { name: 'Garfield', level: 1 })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'The Garfield Movie', level: 2 })).toBeVisible();

    // Verify the movie card is present with correct details
    const movieCard = page.getByRole('listitem', { name: 'movie' }).filter({ hasText: 'The Garfield Movie' });
    await expect(movieCard).toBeVisible();
    await expect(movieCard.getByRole('img', { name: /poster of The Garfield Movie/i })).toBeVisible();
  });
});