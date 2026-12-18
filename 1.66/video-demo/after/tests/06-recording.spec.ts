import { test } from '@playwright/test';

// Chapter 6, AFTER (1.66): end the path with .mp4 and Chromium records AV1 in
// MP4 with its built-in encoder. No FFmpeg. Plays natively in QuickTime.
// Chromium only (use .webm for other browsers). `quality` does not apply.
// Run: npm run mp4, then open test-results/**/checkout.mp4

test('record the store', async ({ page }, testInfo) => {
  await page.screencast.start({ path: testInfo.outputPath('checkout.mp4') });
  await page.goto('https://storedemo.testdino.com/');
  await page.getByRole('link').first().click();
  await page.screencast.stop();
});
