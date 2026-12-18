import { defineConfig, devices } from '@playwright/test';

// Chapter 1, AFTER (1.66): retry by error message.
//   - Any failure gets 1 retry.
//   - A dropped connection or a browser crash gets 3.
// If several rules match, the largest count wins. The error of the LATEST
// failed attempt decides which rules match.
export default defineConfig({
  testDir: './tests',
  testMatch: /01-retries/,
  retries: [
    { count: 1 },
    { count: 3, condition: /ERR_CONNECTION_RESET|Target crashed/ },
  ],
  reporter: [['list'], ['html', { open: 'never' }]],
  // STORE_URL lets you point the demo at a local copy of the store.
  use: { ...devices['Desktop Chrome'], baseURL: process.env.STORE_URL || 'https://storedemo.testdino.com' },
});
