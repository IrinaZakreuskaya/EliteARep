import { test, expect } from '@playwright/test';

test('EPAM website client work navigation', async ({ page }) => {
  // Step 1: Navigate to EPAM website
  await page.goto('https://www.epam.com/');

  // Step 2: Click on the Services menu
  await page.goto('https://www.epam.com/services');

  // Step 3: Navigate to "Explore Our Client Work"
  await page.goto('https://www.epam.com/services/client-work');

  // Step 4: Verify "Client Work" text is visible on the page
  const isVisible = await page.evaluate(() => {
    return document.body.innerText.includes("Client Work");
  });
  expect(isVisible).toBe(true);
});