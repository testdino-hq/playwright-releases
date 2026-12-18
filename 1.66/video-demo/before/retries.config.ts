import { defineConfig, devices } from '@playwright/test';

// Chapter 1, BEFORE (1.65): 1 number for every kind of failure.
// A browser crash and a wrong assertion get the same 2 retries.
export default defineConfig({
  testDir: './tests',
  testMatch: /01-retries/,
  retries: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { ...devices['Desktop Chrome'] },
});
