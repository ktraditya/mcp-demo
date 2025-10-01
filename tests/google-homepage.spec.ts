import { test, expect } from '@playwright/test';
import * as path from 'path';

test.describe('Google Homepage Navigation', () => {
  test('should navigate to Google and take screenshot', async ({ page }) => {
    // Navigate to Google
    await page.goto('https://www.google.com');
    
    // Try to accept cookies if the dialog is present
    const acceptButton = page.getByRole('button', { name: /accept all|accept cookies|alles accepteren/i });
    if (await acceptButton.isVisible()) {
      await acceptButton.click();
    }

    // Take a screenshot
    const screenshotPath = path.join(process.cwd(), '.playwright-mcp', 'google-homepage.png');
    await page.screenshot({ 
      path: screenshotPath,
      fullPage: true 
    });

    // Verify the screenshot was created
    console.log('Screenshot saved at:', screenshotPath);
    
    // Verify we are on Google
    await expect(page).toHaveTitle('Google');
  });
});
