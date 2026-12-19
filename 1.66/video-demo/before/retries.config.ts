import { defineConfig, devices } from '@playwright/test';

// Chapter 1, BEFORE (1.65): 1 number for every kind of failure.
// A dropped connection and a wrong assertion get the same 2 retries.
export default defineConfig({
  testDir: './tests',
  testMatch: /01-retries/,
  retries: 2,
  reporter: [['list'], ['html', { open: 'never' }]],
  // STORE_URL lets you point the demo at a local copy of the store.
  use: { ...devices['Desktop Chrome'], baseURL: process.env.STORE_URL || 'https://storedemo.testdino.com' },
});
