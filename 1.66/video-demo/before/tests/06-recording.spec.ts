import { test } from '@playwright/test';

// Chapter 6, BEFORE (1.65): page.screencast writes WebM through FFmpeg.
// WebM does not open in QuickTime, so you convert it before sharing.
// Run: npm run mp4, then open test-results/**/checkout.webm

test('record the store', async ({ page }, testInfo) => {
  await page.screencast.start({ path: testInfo.outputPath('checkout.webm') });
  await page.goto('https://storedemo.testdino.com/');
  await page.getByRole('link').first().click();
  await page.screencast.stop();
});
