import { defineConfig, devices } from '@playwright/test';

// Chapter 3, BEFORE (1.65): webServer is top level, so it boots for EVERY run,
// even `--project=production`, which never touches localhost.
export default defineConfig({
  testDir: './tests',
  testMatch: /03-web-server/,
  reporter: 'list',
  webServer: {
    command: 'node ../server.mjs',
    url: 'http://localhost:3000',
    env: { PORT: '3000' },
    stdout: 'pipe',
    reuseExistingServer: !process.env.CI,
  },
  projects: [
    { name: 'local', use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3000' } },
    { name: 'production', use: { ...devices['Desktop Chrome'], baseURL: 'https://storedemo.testdino.com' } },
  ],
});
