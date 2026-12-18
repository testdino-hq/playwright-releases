import { test, expect } from '@playwright/test';

// Chapter 8: the breaking changes. This file is the SAME in before/ and after/.
// Run: npm run breaking
//   before/ (1.65): all pass, the old behavior.
//   after/  (1.66): the first 2 fail. The fixes are in after/tests/08-breaking-fixed.spec.ts.

test('8.1 waitForFunction with an async predicate', async ({ page }) => {
  await page.setContent('<body></body>');
  // The predicate never becomes true.
  // 1.65: the returned Promise counts as truthy, so this resolves at once.
  // 1.66: the promise is awaited, `false` keeps waiting, so it times out.
  await page.locator('body').waitForFunction(async () => {
    await new Promise(r => setTimeout(r, 500));
    return false;
  }, undefined, { timeout: 3000 });
});

test('8.2 aria snapshot of a required field', async ({ page }) => {
  await page.setContent('<label>Email <input required></label>');
  // 1.66 adds [required] to the snapshot (also for aria-required="true").
  // A stored snapshot string like this one breaks. (toMatchAriaSnapshot
  // templates match partially, so they keep passing without [required].)
  expect(await page.getByRole('textbox').ariaSnapshot()).toBe('- textbox "Email"');
});

test('8.4 cookie default path', async ({ context }) => {
  await context.addCookies([
    { name: 'session', value: 'abc', url: 'https://storedemo.testdino.com/api/login' },
  ]);
  // 1.65 prints '/api/'. 1.66 prints '/api' (RFC 6265 default path).
  console.log('cookie path:', (await context.cookies())[0].path);
});
