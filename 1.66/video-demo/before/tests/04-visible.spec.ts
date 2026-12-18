import { test, expect } from '@playwright/test';

// Chapter 4, BEFORE (1.65): locators also match hidden elements.
// The hidden "One" is counted, and first() picks it. Both assertions fail.
// This is the classic hidden mobile menu / duplicate element bug.
// Run: npm run visible

test('visible items', async ({ page }) => {
  await page.setContent('<div hidden>One</div><div>Two</div><div>Three</div>');
  await expect(page.locator('div')).toHaveCount(2);
  await expect(page.locator('div').first()).toHaveText('Two');
});
