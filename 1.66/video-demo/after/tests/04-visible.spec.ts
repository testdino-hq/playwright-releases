import { test, expect } from '@playwright/test';

// Chapter 4, AFTER (1.66): 1 line, and locators match visible elements only.
// first(), last() and nth() pick among visible ones. An explicit
// .filter({ visible: false }) still wins. Default is false.
// Also available on browser.newContext() and launchPersistentContext().
// Run: npm run visible
test.use({ locateOnlyVisible: true });

test('visible items', async ({ page }) => {
  await page.setContent('<div hidden>One</div><div>Two</div><div>Three</div>');
  await expect(page.locator('div')).toHaveCount(2);
  await expect(page.locator('div').first()).toHaveText('Two');
});
