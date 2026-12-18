import { defineConfig, devices } from '@playwright/test';

// Chapter 3, AFTER (1.66): webServer moves INTO the local project.
// It boots only when `local` (or a project that depends on it) is selected.
// Project servers start after globalSetup and stop before globalTeardown.
export default defineConfig({
  testDir: './tests',
  testMatch: /03-web-server/,
  reporter: 'list',
  projects: [
    {
      name: 'local',
      webServer: {
        command: 'node ../server.mjs',
        url: 'http://localhost:3000',
        env: { PORT: '3000' },
        stdout: 'pipe',
        reuseExistingServer: !process.env.CI,
      },
      use: { ...devices['Desktop Chrome'], baseURL: 'http://localhost:3000' },
    },
    { name: 'production', use: { ...devices['Desktop Chrome'], baseURL: 'https://storedemo.testdino.com' } },
  ],
});
