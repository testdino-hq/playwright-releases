import { defineConfig, devices } from '@playwright/test';

// Default config for the chapters that need no special setup:
// 04 visible-only locators, 06 recordings, 07 quick hits, 08 breaking changes.
export default defineConfig({
  testDir: './tests',
  testIgnore: /0[1-3]-/,
  reporter: [['list'], ['html', { open: 'never' }]],
  // STORE_URL lets you point the demo at a local copy of the store.
  use: { ...devices['Desktop Chrome'], baseURL: process.env.STORE_URL || 'https://storedemo.testdino.com' },
});
