import { test, expect } from '@playwright/test';

// Chapter 7, AFTER (1.66): background tabs.
// Run: npm run quick -- --headed
// The store stays in front while a helper tab opens the contact page behind it.

test('newPage({ background }) does not steal focus', async ({ context, page }) => {
  await page.goto('https://storedemo.testdino.com/');
  const helper = await context.newPage({ background: true });
  await helper.goto('https://storedemo.testdino.com/contact-us');
  await expect(helper.getByTestId('contact-us-first-name-input')).toBeVisible();
  await helper.close();
});
