// Chapter 5, AFTER (1.66): attach to your real Chrome profile.
//
// Before: relaunch Chrome with --remote-debugging-port and connect to the port.
// Now: Chrome opens the Playwright Extension connect page, you pick the tabs
// to share, and Playwright attaches to them.
//
// Needs the Playwright Extension installed in Chrome. The approval step needs
// a person, so this is for local work and agents on your machine, not CI.
//
// Run: node scripts/connect-profile.ts   (Node 22.18+ runs .ts directly)
//
// Other targets:
//   'extension://chrome/Profile 1'   another Chrome profile
//   'remote-debugging://msedge'      Edge with remote debugging enabled
//   Both accept a URL-encoded `userDataDir` query parameter.
import { chromium } from '@playwright/test';

// PW_BROWSER picks another target, such as a separate demo profile.
const browser = await chromium.connectOverCDP(process.env.PW_BROWSER ?? 'extension://chrome', {
  timeout: 120_000,
});
const context = browser.contexts()[0];
console.log(context.pages().map(page => page.url()));
await browser.close();
