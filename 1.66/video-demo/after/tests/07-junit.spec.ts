import { test, expect } from '@playwright/test';

// Chapter 7: JUnit file paths. This file is the SAME in before/ and after/.
// Run: npm run junit, then open junit.xml and compare the <testcase> lines.

test('cart link is visible', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/');
  await expect(page.getByRole('link').first()).toBeVisible();
});
