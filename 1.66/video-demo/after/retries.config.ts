import { defineConfig, devices } from '@playwright/test';

// Chapter 1, AFTER (1.66): retry by error message.
//   - Any failure gets 1 retry.
//   - A crash or a dead worker gets 3.
// If several rules match, the largest count wins. The error of the LATEST
// failed attempt decides which rules match.
export default defineConfig({
  testDir: './tests',
  testMatch: /01-retries/,
  retries: [
    { count: 1 },
    { count: 3, condition: /Target crashed|worker process exited unexpectedly/ },
  ],
  reporter: [['list'], ['html', { open: 'never' }]],
  use: { ...devices['Desktop Chrome'] },
});
