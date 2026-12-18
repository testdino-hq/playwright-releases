import { test, expect } from '@playwright/test';

// (1.66) Project-specific web servers. Run with: npm run production
//
// playwright.config.ts puts `webServer` on the `local` project, not at the
// top level. This file runs in the `production` project, which has no server.
//
// THE PROBLEM BEFORE 1.66
//   A top-level webServer started for every run. Running smoke tests against
//   production still built and booted the local app, and failed when it
//   could not start on the CI box.
//
// THE 1.66 SOLUTION
//   `projects[].webServer` starts only when that project (or one depending on
//   it) is selected. `--project=production` starts nothing.
//   Note: project servers start AFTER globalSetup and stop BEFORE
//   globalTeardown, so those hooks can not use them.

test('the local server is not started for the production project', async ({ request }, testInfo) => {
  // FullProject.webServer (1.66) lists this project's servers: none here.
  expect(testInfo.project.webServer).toEqual([]);

  // And nothing is listening on the local port.
  await expect(request.get('http://localhost:5173/')).rejects.toThrow(/ECONNREFUSED/);
});
