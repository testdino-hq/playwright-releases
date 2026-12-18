import { test, expect } from '@playwright/test';

// Chapter 6, BEFORE (1.65): page.screencast writes WebM through FFmpeg.
// QuickTime can't open WebM, so you convert it before you attach it to a bug.
// Run: npm run mp4, then open test-results/06-recording-*/add-to-cart.webm

test('record adding the Dell laptop to the cart', async ({ page }, testInfo) => {
  await page.screencast.start({ path: testInfo.outputPath('add-to-cart.webm') });
  await page.goto('https://storedemo.testdino.com/products');
  await page.getByTestId('all-products-search-input').fill('Dell');
  await page.getByTestId('all-products-header').click();
  await page.getByTestId('add-to-cart-button').click();
  await expect(page.getByTestId('header-cart-count').first()).toHaveText('1');
  await page.screencast.stop();
});
