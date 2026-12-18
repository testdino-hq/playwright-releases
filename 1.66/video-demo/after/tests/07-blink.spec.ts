import { test, expect } from '@playwright/test';

// Chapter 7, AFTER (1.66): Blink mode for screenshot diffs.
//   1. npm run blink:baseline        saves the red button as the baseline
//   2. npm run blink                 renders a green button, test fails
//   3. npm run report                open the failed test, pick "Blink":
//                                    expected and actual alternate in place
// Also in Trace Viewer.

test('buy button', async ({ page }) => {
  const color = process.env.BUTTON_COLOR || '#e8473f';
  await page.setContent(`
    <button style="font: 600 24px system-ui; padding: 16px 32px; border: 0;
      border-radius: 8px; color: #fff; background: ${color}">Add to cart</button>
  `);
  await expect(page.getByRole('button')).toHaveScreenshot('buy-button.png');
});
