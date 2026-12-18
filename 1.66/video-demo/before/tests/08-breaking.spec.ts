import { test, expect } from '@playwright/test';

// Chapter 8: what broke when I upgraded. This file is the SAME in before/ and after/.
// Run: npm run breaking
//   before/ (1.65): all 3 pass, cookie path '/api/'.
//   after/  (1.66): 8.1 and 8.2 fail, cookie path '/api'.
// The fixes are in after/tests/08-breaking-fixed.spec.ts.

test('8.1 wait until the store shows 15 products', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/products');
  // My check is wrong: the store has 14 products, not 15.
  // 1.65: an async check returns a Promise, a Promise counts as "true", so
  //       this passes at once and hides my mistake.
  // 1.66: Playwright waits for the real answer, false, and times out.
  await page.getByTestId('all-products-results-count').waitForFunction(
      async el => el.textContent === 'Showing 15 products', undefined, { timeout: 3000 });
});

test('8.2 snapshot of the login email field', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/login');
  const email = page.getByTestId('login-email-input');
  // The label already shows a * but the input isn't marked required yet.
  // Mark it required, like most real login forms.
  await email.evaluate(el => el.setAttribute('required', ''));
  // 1.66 adds [required] to aria snapshots, so a stored snapshot changes.
  expect(await email.ariaSnapshot()).toBe('- textbox "Email Address *":\n  - /placeholder: Your email address');
});

test('8.4 cookie for the store API', async ({ context }) => {
  await context.addCookies([
    { name: 'session', value: 'abc', url: 'https://storedemo-api.testdino.com/api/login' },
  ]);
  // 1.65 prints '/api/'. 1.66 prints '/api' (the standard cookie rule).
  console.log('cookie path:', (await context.cookies())[0].path);
});
