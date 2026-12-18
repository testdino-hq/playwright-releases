import { defineConfig, devices } from '@playwright/test';

// Chapter 7, AFTER (1.66): addFileAttribute writes file="..." on every
// <testcase>. fileRoot sets the folder that the path is relative to.
export default defineConfig({
  testDir: './tests',
  testMatch: /07-junit/,
  reporter: [['list'], ['junit', { outputFile: 'junit.xml', addFileAttribute: true, fileRoot: '.' }]],
  // STORE_URL lets you point the demo at a local copy of the store.
  use: { ...devices['Desktop Chrome'], baseURL: process.env.STORE_URL || 'https://storedemo.testdino.com' },
});
