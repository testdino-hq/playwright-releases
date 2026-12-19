import { defineConfig, devices } from '@playwright/test';

// Chapter 2, AFTER (1.66): retryStrategy 'deferred' queues every retry behind
// the tests that have not run yet. With more workers, retries still run in
// parallel. If CI times out, you lose retries, not coverage.
export default defineConfig({
  testDir: './tests',
  testMatch: /02-deferred/,
  workers: 1,
  retries: 2,
  retryStrategy: 'deferred',
  reporter: 'list',
  // STORE_URL lets you point the demo at a local copy of the store.
  use: { ...devices['Desktop Chrome'], baseURL: process.env.STORE_URL || 'https://storedemo.testdino.com' },
});
