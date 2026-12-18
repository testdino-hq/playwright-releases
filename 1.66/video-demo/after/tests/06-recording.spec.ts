import { test, expect } from '@playwright/test';

// Chapter 6, AFTER (1.66): end the path with .mp4 and Chromium records MP4
// with its own encoder. No FFmpeg. Opens in QuickTime, Slack and Jira.
// Chromium only (use .webm for other browsers). `quality` does not apply.
// Run: npm run mp4, then open test-results/06-recording-*/add-to-cart.mp4

test('record adding the Dell laptop to the cart', async ({ page }, testInfo) => {
  await page.screencast.start({ path: testInfo.outputPath('add-to-cart.mp4') });
  await page.goto('https://storedemo.testdino.com/products');
  await page.getByTestId('all-products-search-input').fill('Dell');
  await page.getByTestId('all-products-header').click();
  await page.getByTestId('add-to-cart-button').click();
  await expect(page.getByTestId('header-cart-count').first()).toHaveText('1');
  await page.screencast.stop();
});
