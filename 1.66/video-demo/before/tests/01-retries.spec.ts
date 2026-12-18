import { test, expect } from '@playwright/test';

// Chapter 1: error-based retries. This file is the SAME in before/ and after/.
// Only retries.config.ts changes. Run: npm run retries

test('home page loads (simulated infra crash)', async ({ page }, testInfo) => {
  // I can't crash Chromium on demand, so the first 3 attempts throw the exact
  // error a crash produces. Retry rules match on the message, so it behaves
  // the same as a real crash.
  if (testInfo.retry < 3)
    throw new Error('Target crashed');
  await page.goto('https://storedemo.testdino.com/');
  await expect(page).toHaveURL(/storedemo/);
});

test('product price is correct (real bug)', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/');
  // Deliberately wrong expectation: this is a real assertion failure.
  await expect(page.getByText('$0.00')).toBeVisible({ timeout: 3000 });
});
