import { test, expect } from '@playwright/test';

test('EPAM website validation flow', async ({ page }) => {
    // Step 1: Navigate to EPAM homepage
    await page.goto('https://www.epam.com/');

    // Step 2: Navigate to the "Services" page directly
    await page.goto('https://www.epam.com/services');

    // Step 3: Click the "Explore Our Client Work" link
    const exploreClientWorkLink = page.locator('text=Explore Our Client Work');
    await expect(exploreClientWorkLink).toBeVisible();
    await exploreClientWorkLink.click();

    // Step 4: Verify "Client Work" text is visible on the page
    const clientWorkText = page.locator('text=Client Work');
    await expect(clientWorkText).toBeVisible();
});