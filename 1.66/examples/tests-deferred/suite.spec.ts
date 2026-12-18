import { test, expect } from '@playwright/test';

// Run with: npm run deferred   (uses playwright.deferred.config.ts)
//
// One flaky test and six normal ones, 2 workers. With retryStrategy: 'deferred'
// the retry of `flaky checkout` is queued behind every first attempt. The order
// reporter prints something like:
//
//   start  flaky checkout       (attempt 1)
//   start  search 1             (attempt 1)
//   ...
//   start  search 6             (attempt 1)
//   start  flaky checkout       (attempt 2)   <- retry runs last
//
// With the default 'immediate', attempt 2 starts right after attempt 1 fails,
// before most of the searches.

test('flaky checkout', async ({}, testInfo) => {
  expect(testInfo.retry, 'fails on the first attempt only').toBeGreaterThan(0);
});

for (let i = 1; i <= 6; i++) {
  test(`search ${i}`, async () => {
    await new Promise(r => setTimeout(r, 300));
  });
}
