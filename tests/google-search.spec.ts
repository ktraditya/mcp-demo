import { test, expect } from '@playwright/test';

test.describe('Google Search', () => {
  test('should search for MCP and take screenshot of results', async ({ page }) => {
    // Navigate to Google
    await page.goto('https://www.google.com');
    
    // Try to accept cookies if the dialog is present
    const acceptButton = page.getByRole('button', { name: 'Alles accepteren' });
    if (await acceptButton.isVisible()) {
      await acceptButton.click();
    }
    
    // Fill in search box with "MCP"
    await page.getByRole('combobox', { name: 'Zoek' }).fill('MCP');
    
    // Press Enter to perform search
    await page.keyboard.press('Enter');
    
    // Wait for search results to be visible
    await expect(page).toHaveURL(/.*search\?q=MCP.*/);
    
    // Take a screenshot of the full page
    await page.screenshot({
      path: 'google-mcp-search-results.png',
      fullPage: true
    });
  });
});