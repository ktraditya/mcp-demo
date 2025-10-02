import { test, expect } from '@playwright/test';

test('navigate to OpenAI website', async ({ page }) => {
  // Navigate to Google
  await page.goto('https://www.google.com');
  
  // Wait for the search input to be ready
  await page.waitForSelector('textarea[name="q"]');
  
  // Type "open ai" in the search bar and press Enter
  await page.fill('textarea[name="q"]', 'open ai');
  await page.keyboard.press('Enter');
  
  // Wait for the search results to load
  await page.waitForSelector('h3:has-text("OpenAI")');
  
  // Click on the first result that links to OpenAI
  await page.click('a[href*="openai.com"]:has-text("OpenAI")');
  
  // Wait for the OpenAI page to load completely
  await page.waitForLoadState('networkidle');
  
  // Take a screenshot of the full page
  await page.screenshot({
    path: 'open_ai_page.png',
    fullPage: true
  });
});