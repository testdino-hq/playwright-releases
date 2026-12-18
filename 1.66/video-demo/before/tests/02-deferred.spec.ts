import { test, expect } from '@playwright/test';

// Chapter 2: deferred retries. This file is the SAME in before/ and after/.
// Only deferred.config.ts changes. Run: npm run deferred, then npm run deferred:ci
//
// 1 slow, flaky checkout test and 4 quick store checks, 1 worker.
// Watch the order: when does the checkout test get retried?

test('A: checkout (slow and flaky)', async ({ page }, testInfo) => {
  await page.goto('https://storedemo.testdino.com/products');
  await page.waitForTimeout(3000); // a slow payment step
  if (testInfo.retry < 2)
    throw new Error('payment page timed out');
});

test('B: home page', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/');
  await expect(page.getByTestId('hero-title')).toBeVisible();
});

test('C: product list', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/products');
  await expect(page.getByTestId('all-products-results-count')).toHaveText('Showing 14 products');
});

test('D: search', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/products');
  await page.getByTestId('all-products-search-input').fill('JBL');
  await expect(page.getByTestId('all-products-header')).toHaveText('JBL Charge 4 Bluetooth Speaker');
});

test('E: contact page', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/contact-us');
  await expect(page.getByTestId('contact-us-first-name-input')).toBeVisible();
});
