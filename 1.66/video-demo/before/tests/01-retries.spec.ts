import { test, expect } from '@playwright/test';

// Chapter 1: error-based retries. This file is the SAME in before/ and after/.
// Only retries.config.ts changes. Run: npm run retries
//
// 2 tests on the TestDino demo store:
//   1. The network drops the first 3 times, then the home page opens fine.
//      That's an infrastructure problem, like a busy CI machine.
//      Retrying is the right call.
//   2. I expect the Dell laptop to cost $1,500. The store says $1,560.
//      That's a real mistake in my test. Retrying will never fix it.

test('home page opens (network drops 3 times first)', async ({ page }, testInfo) => {
  // Attempts 1 to 3: every request is cut off, so the browser gets a real
  // net::ERR_CONNECTION_RESET error. Attempt 4: the network works again.
  if (testInfo.retry < 3)
    await page.route('**/*', route => route.abort('connectionreset'));
  await page.goto('/');
  await expect(page.getByTestId('hero-title')).toHaveText('Demo E-commerce Testing Store');
});

test('Dell laptop costs $1,500 (real bug: it costs $1,560)', async ({ page }) => {
  await page.goto('/products');
  await page.getByTestId('all-products-search-input').fill('Dell');
  await expect(page.getByTestId('all-products-price')).toHaveText('$1,500', { timeout: 3000 });
});
