import { defineConfig, devices } from '@playwright/test';

// Chapter 2, BEFORE (1.65): a failed test is retried as soon as possible,
// mixed into the run. Watch the order in the list output.
export default defineConfig({
  testDir: './tests',
  testMatch: /02-deferred/,
  workers: 1,
  retries: 2,
  reporter: 'list',
  use: { ...devices['Desktop Chrome'] },
});
