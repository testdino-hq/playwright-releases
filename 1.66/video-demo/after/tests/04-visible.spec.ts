import { test, expect } from '@playwright/test';

// Chapter 4, AFTER (1.66): same store, same phone size, 1 extra option.
// locateOnlyVisible makes locators skip hidden elements, so first() is the
// link you can actually see in the phone menu.
// An explicit .filter({ visible: false }) still wins. Default is false.
// Run: npm run visible

test.use({ viewport: { width: 390, height: 844 }, actionTimeout: 5000, locateOnlyVisible: true });

test('open All Products from the phone menu', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/');
  await page.getByTestId('header-menu-icon').click();
  await page.getByText('All Products').first().click();
  await expect(page.getByTestId('all-products-results-count')).toHaveText('Showing 14 products');
});
