import { test, expect } from '@playwright/test';

// Chapter 8, the fixes for 1.66. Run: npm run breaking:fixed

test('8.1 fix: wait for the real number, 14', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/products');
  await page.getByTestId('all-products-results-count').waitForFunction(
      async el => el.textContent === 'Showing 14 products', undefined, { timeout: 3000 });
});

test('8.2 fix: update the stored snapshot', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/login');
  const email = page.getByTestId('login-email-input');
  await email.evaluate(el => el.setAttribute('required', ''));
  expect(await email.ariaSnapshot()).toBe('- textbox "Email Address *" [required]:\n  - /placeholder: Your email address');
});

test('8.4 fix: set the cookie path yourself', async ({ context }) => {
  await context.addCookies([
    { name: 'session', value: 'abc', domain: 'storedemo-api.testdino.com', path: '/api/' },
  ]);
  const [cookie] = await context.cookies();
  expect(cookie.path).toBe('/api/');
});
