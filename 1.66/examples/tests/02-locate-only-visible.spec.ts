import { test, expect } from '@playwright/test';

// (1.66) locateOnlyVisible: locators ignore hidden elements.
//
// THE PROBLEM BEFORE 1.66
//   Responsive pages render the same link twice: one in a hidden mobile menu,
//   one in the desktop menu. `getByRole('link', { name: 'Cart' })` was fine
//   (roles skip hidden elements), but CSS and text locators were not:
//   `page.locator('a', { hasText: 'Cart' })` hit a strict mode violation, and
//   `.first()` / `.nth()` counted hidden items too. The fix was a
//   `.filter({ visible: true })` on every locator.
//
// THE 1.66 SOLUTION
//   test.use({ locateOnlyVisible: true }) makes every locator in scope match
//   visible elements only, and first() / last() / nth() pick among visible
//   ones. An explicit `filter({ visible: false })` still wins.
//   Default is false. Turn it on per file or describe first, not globally.

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe('without locateOnlyVisible (default)', () => {
  test('hidden duplicates are counted', async ({ page }) => {
    await expect(page.locator('a', { hasText: 'Cart' })).toHaveCount(2);
    await expect(page.locator('li').first()).toHaveText('Drone (unavailable)');
  });
});

test.describe('with locateOnlyVisible', () => {
  test.use({ locateOnlyVisible: true });

  test('only the visible link matches, so no strict mode violation', async ({ page }) => {
    const cart = page.locator('a', { hasText: 'Cart' });
    await expect(cart).toHaveCount(1);
    await expect(cart).toBeVisible();
  });

  test('first() and nth() skip hidden items', async ({ page }) => {
    const options = page.locator('li');
    await expect(options).toHaveCount(2);
    await expect(options.first()).toHaveText('Standard');
    await expect(options.nth(1)).toHaveText('Express');
  });

  test('an explicit visibility filter still wins', async ({ page }) => {
    await expect(page.locator('li').filter({ visible: false })).toHaveText('Drone (unavailable)');
  });
});

test('also works on a context you create yourself', async ({ browser, baseURL }) => {
  const context = await browser.newContext({ locateOnlyVisible: true, baseURL });
  const page = await context.newPage();
  await page.goto('/');
  await expect(page.locator('a', { hasText: 'Cart' })).toHaveCount(1);
  await context.close();
});
