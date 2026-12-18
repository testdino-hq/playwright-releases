import { test, expect } from '@playwright/test';

// Smaller 1.66 additions, one test each.

test('newPage({ background }) opens a tab without bringing it to the front', async ({ context, page }) => {
  await page.goto('/');

  // Before: every newPage() was selected and brought to the front. In a headed
  // run, or when connected to a real browser profile (see connectOverCDP with
  // extension:// in the readme), a helper tab that reads an email or an admin
  // page stole focus from the page under test.
  // Headless browsers report every page as visible, so this test only shows
  // the call. Run it with --headed to see the tab stay in the background.
  const helper = await context.newPage({ background: true });
  await helper.goto('/');
  await expect(helper.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  await helper.close();
});

test('getByLabel finds form-associated custom elements', async ({ page }) => {
  await page.goto('/');

  // <label for="zip"> points at <zip-input>, a custom element with
  // `static formAssociated = true`. Before 1.66 getByLabel did not match it.
  await expect(page.getByLabel('ZIP code')).toHaveAttribute('id', 'zip');
});

test.describe('testInfo.locks', () => {
  test.describe.configure({ lock: 'shared-inbox' });

  test('lists declared locks, inherited ones included', { lock: 'payments' }, async ({}, testInfo) => {
    // Useful in fixtures: skip expensive cleanup unless the test holds a lock.
    // It shows what was DECLARED, not whether a lock is held right now.
    expect(testInfo.locks.sort()).toEqual(['payments', 'shared-inbox']);
  });
});

test('FullProject.workers is a resolved number', async ({}, testInfo) => {
  // The `local` project sets `workers: '50%'`. FullProject.workers (new in
  // 1.66) gives reporters and fixtures the resolved number, for example 2 on a
  // 4-core machine. It is undefined when the project sets no limit.
  expect(typeof testInfo.project.workers).toBe('number');
  expect(testInfo.project.workers).toBeGreaterThan(0);
});
