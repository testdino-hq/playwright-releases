import { test, expect } from '@playwright/test';

// Chapter 2: deferred retries. This file is the SAME in before/ and after/.
// Only deferred.config.ts changes. Run: npm run deferred
// Watch the order: when does "A: flaky, slow" get retried?

test('A: flaky, slow', async ({ page }, testInfo) => {
  await page.goto('https://storedemo.testdino.com/');
  await page.waitForTimeout(3000);
  if (testInfo.retry < 2)
    throw new Error('flaky failure');
});

for (const name of ['B', 'C', 'D', 'E']) {
  test(`${name}: normal test`, async ({ page }) => {
    await page.goto('https://storedemo.testdino.com/');
    await expect(page).toHaveURL(/storedemo/);
  });
}
