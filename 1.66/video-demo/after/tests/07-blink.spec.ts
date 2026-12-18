import { test, expect } from '@playwright/test';

// Chapter 7, AFTER (1.66): Blink mode for screenshot diffs.
//   1. npm run blink:baseline   saves the store's "Shop Now" button as it is
//   2. npm run blink            pretends a developer changed the button color,
//                               so the screenshot test fails
//   3. npm run report           open the failed test, pick "Blink": the old and
//                               new button flip in place, the change jumps out
// Also in Trace Viewer.

test('Shop Now button looks right', async ({ page }) => {
  await page.goto('https://storedemo.testdino.com/');
  if (process.env.BUTTON_COLOR) {
    await page.addStyleTag({
      content: `[data-testid="hero-shop-now"] { background: ${process.env.BUTTON_COLOR} !important; }`,
    });
  }
  await expect(page.getByTestId('hero-shop-now')).toHaveScreenshot('shop-now.png');
});
