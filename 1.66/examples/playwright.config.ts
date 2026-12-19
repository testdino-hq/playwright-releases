import { defineConfig, devices } from '@playwright/test';

const BASE = 'http://localhost:5173';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,

  // (1.66) Conditional retries. `retries` takes a list of rules instead of one
  // number. Each rule has a `count` and an optional `condition` regex that is
  // matched against the error message of the failed attempt.
  //
  //   - The largest matching `count` wins.
  //   - The LATEST failed attempt decides which rules match, so a test that
  //     first crashes and then fails an assertion drops back to 1 retry.
  //
  // Before 1.66 you had one number for everything. `retries: 3` hid real bugs
  // behind 3 reruns, `retries: 1` was not enough for a flaky CI runner.
  // Now: 1 retry for normal failures, 3 for infrastructure noise.
  // See tests/01-conditional-retries.spec.ts.
  retries: [
    { count: 1 },
    { count: 3, condition: /Target crashed|ECONNRESET|worker process exited unexpectedly/ },
  ],

  reporter: [['list'], ['html', { open: 'never' }]],

  use: { baseURL: BASE },

  projects: [
    {
      // (1.66) Project-specific web server. It starts only when this project,
      // or a project that depends on it, is selected.
      //
      // Before 1.66 a top-level `webServer` started for every run, so
      // `--project=production` still booted your local dev server and waited
      // for it. Top-level servers still work and still start for the whole run.
      name: 'local',
      testIgnore: /03-project-web-server\.spec\.ts/,
      // Per-project worker limit. Reporters and testInfo.project see it as a
      // resolved number in 1.66 (see 05-quick-hits).
      workers: '50%',
      webServer: {
        command: 'node server.mjs',
        url: BASE,
        reuseExistingServer: !process.env.CI,
      },
      use: { ...devices['Desktop Chrome'] },
    },
    {
      // Runs WITHOUT the local server. `npm run production` proves it.
      // `default: false` (from 1.64) keeps it out of a plain `npm test`,
      // where the local server is up and the check would be meaningless.
      name: 'production',
      testMatch: /03-project-web-server\.spec\.ts/,
      default: false,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
