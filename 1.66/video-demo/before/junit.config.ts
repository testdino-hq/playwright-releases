import { defineConfig, devices } from '@playwright/test';

// Chapter 7, BEFORE (1.65): <testcase> has no file attribute.
export default defineConfig({
  testDir: './tests',
  testMatch: /07-junit/,
  reporter: [['list'], ['junit', { outputFile: 'junit.xml' }]],
  // STORE_URL lets you point the demo at a local copy of the store.
  use: { ...devices['Desktop Chrome'], baseURL: process.env.STORE_URL || 'https://storedemo.testdino.com' },
});
