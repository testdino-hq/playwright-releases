import { test, expect } from '@playwright/test';

// Chapter 3: project-specific web servers. This file is the SAME in before/
// and after/. Only webserver.config.ts changes.
//   npm run webserver         -> production only. Does the local server boot?
//   npm run webserver:local   -> local only. The server must boot.

test('home page loads', async ({ page, baseURL }) => {
  await page.goto('/');
  await expect(page).toHaveURL(new RegExp(baseURL!.replace(/^https?:\/\//, '')));
});
