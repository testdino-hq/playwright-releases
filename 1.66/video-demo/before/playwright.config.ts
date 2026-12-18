import { defineConfig, devices } from '@playwright/test';

// Default config for the chapters that need no special setup:
// 04 visible-only locators, 06 recordings, 07 quick hits, 08 breaking changes.
export default defineConfig({
  testDir: './tests',
  testIgnore: /0[1-3]-/,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { ...devices['Desktop Chrome'] },
});
