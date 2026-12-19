import { test, expect } from '@playwright/test';

// The 4 breaking changes in 1.66, each as a passing test of the NEW behavior.

test('locator.waitForFunction awaits async predicates', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => setTimeout(() => document.body.dataset.ready = '1', 300));

  // Before: an async predicate returns a Promise, a Promise is truthy, so the
  // wait passed at once, before `ready` was set.
  // Now: the promise is awaited. `false` keeps waiting, a rejection fails.
  await page.locator('body').waitForFunction(async body => body.dataset.ready === '1');
  await expect(page.locator('body')).toHaveAttribute('data-ready', '1');
});

test('aria snapshots mark required fields and use option labels', async ({ page }) => {
  await page.goto('/');

  // Before: `- textbox "Email"`. Now `[required]` is part of the snapshot.
  // Update stored snapshots of forms after upgrading.
  await expect(page.getByRole('textbox', { name: 'Email' })).toMatchAriaSnapshot(
      '- textbox "Email" [required]');

  // <option label="India">IN</option> is now named "India", not "IN".
  await expect(page.getByRole('option', { name: 'India' })).toHaveCount(1);
});

test('cookies added with a url use the RFC 6265 default path', async ({ context, baseURL }) => {
  await context.addCookies([
    { name: 'session', value: 'abc', url: `${baseURL}/api/login` },
  ]);

  // Before: path '/api/'. Now: '/api', without the final slash.
  // If you need a scope, set `path` and `domain` yourself.
  const [cookie] = await context.cookies();
  expect(cookie.path).toBe('/api');
});

// The 4th change is new browsers: Chromium 160, Firefox 162, WebKit 27.2.
// Expect small screenshot diffs. Re-baseline visual tests after upgrading.
