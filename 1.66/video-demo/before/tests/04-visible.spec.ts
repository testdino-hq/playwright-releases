import { test, expect } from '@playwright/test';

// Chapter 4, BEFORE (1.65): the store on a phone-size screen.
// The desktop menu is hidden but still in the page. getByText('All Products')
// finds it first, so first() is the hidden desktop link and the click waits
// for it to become visible until it times out.
// Run: npm run visible

test.use({ viewport: { width: 390, height: 844 }, actionTimeout: 5000 });

test('open All Products from the phone menu', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/');
  await page.getByTestId('header-menu-icon').click();
  await page.getByText('All Products').first().click();
  await expect(page.getByTestId('all-products-results-count')).toHaveText('Showing 14 products');
});
