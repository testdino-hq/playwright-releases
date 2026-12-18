import { test, expect } from '@playwright/test';

// Chapter 8, the fixes for 1.66. Run: npm run breaking:fixed

test('8.1 fix: async predicates must really return true', async ({ page }) => {
  await page.setContent('<body></body>');
  await page.evaluate(() => setTimeout(() => document.body.dataset.ready = '1', 500));
  await page.locator('body').waitForFunction(async body => {
    await new Promise(r => setTimeout(r, 100));
    return body.dataset.ready === '1';
  }, undefined, { timeout: 3000 });
});

test('8.2 fix: update the snapshot and review the diff', async ({ page }) => {
  await page.setContent('<label>Email <input required></label>');
  // Re-record stored snapshots (npx playwright test --update-snapshots for
  // .aria.yml files) and review the diff.
  expect(await page.getByRole('textbox').ariaSnapshot()).toBe('- textbox "Email" [required]');
});

test('8.4 fix: set path and domain yourself', async ({ context }) => {
  await context.addCookies([
    { name: 'session', value: 'abc', domain: 'storedemo.testdino.com', path: '/api/' },
  ]);
  const [cookie] = await context.cookies();
  expect(cookie.path).toBe('/api/');
});
