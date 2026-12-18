import { test, expect } from '@playwright/test';

// Chapter 1: error-based retries. This file is the SAME in before/ and after/.
// Only retries.config.ts changes. Run: npm run retries
//
// 2 tests on the TestDino demo store:
//   1. The browser "crashes" 3 times, then the home page opens fine.
//      That's an infrastructure problem. Retrying is the right call.
//   2. I expect the Dell laptop to cost $1,500. The store says $1,560.
//      That's a real bug in my test. Retrying will never fix it.

test('home page opens (browser crashes 3 times first)', async ({ page }, testInfo) => {
  // I can't crash Chrome on demand, so I throw the exact message a crash
  // gives. Retry rules read the message, so to Playwright this IS a crash.
  if (testInfo.retry < 3)
    throw new Error('Target crashed');
  await page.goto('https://storedemo.testdino.com/');
  await expect(page.getByTestId('hero-title')).toHaveText('Demo E-commerce Testing Store');
});

test('Dell laptop costs $1,500 (real bug: it costs $1,560)', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/products');
  await page.getByTestId('all-products-search-input').fill('Dell');
  await expect(page.getByTestId('all-products-price')).toHaveText('$1,500', { timeout: 3000 });
});
