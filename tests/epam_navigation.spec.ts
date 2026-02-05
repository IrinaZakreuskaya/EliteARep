import { test, expect } from '@playwright/test';

test('EPAM website test scenario', async ({ page }) => {

  // Navigate to the EPAM website
  await page.goto('https://www.epam.com/');

  // Click on the "Services" link from the header menu
  await page.locator('text=Services').click();

  // Verify navigation to the Services page
  await expect(page).toHaveURL(/\/services/);

  // Click "Explore Our Client Work"
  const clientWork = page.locator('text=Explore Our Client Work');
  await clientWork.click();

  // Verify that the "Client Work" text is visible
  await expect(page.locator('h1:has-text("Client Work")')).toBeVisible();

});