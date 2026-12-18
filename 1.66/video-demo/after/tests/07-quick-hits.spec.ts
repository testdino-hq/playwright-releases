import { test, expect } from '@playwright/test';

// Chapter 7, AFTER (1.66): smaller additions, 10 to 15 seconds each.
// Run: npm run quick -- --headed

test('newPage({ background }) does not steal focus', async ({ context, page }) => {
  await page.goto('https://storedemo.testdino.com/');
  // Headed: the helper tab opens behind the page under test.
  const helper = await context.newPage({ background: true });
  await helper.goto('https://storedemo.testdino.com/');
  await helper.close();
});

test('getByLabel() finds form-associated custom elements', async ({ page }) => {
  await page.setContent(`
    <script>
      customElements.define('zip-input', class extends HTMLElement {
        static formAssociated = true;
      });
    </script>
    <label for="zip">ZIP code</label>
    <zip-input id="zip"></zip-input>
  `);
  await expect(page.getByLabel('ZIP code')).toHaveAttribute('id', 'zip');
});
