import { defineConfig, devices } from '@playwright/test';

// (1.66) retryStrategy: 'deferred'
//
// Three strategies decide WHEN a failed test is retried:
//
//   'immediate' (default)  retry as soon as a worker is free, mixed into the run
//   'isolated'             retry at the very end, one by one, in ONE worker
//   'deferred'  (new)      queue the retry after all tests that have not run yet,
//                          but still run retries in parallel, up to `workers`
//
// Why it matters: with a hard CI time limit, 'immediate' can spend the budget
// on retries of 1 flaky test while 200 tests never got their first attempt.
// 'deferred' finishes every first attempt first. 'isolated' did that too, but
// ran all retries serially, which is slow when 20 tests failed.
//
// Run: npm run deferred
// The reporter prints the order. The retry of the flaky test comes after all
// the first attempts.
export default defineConfig({
  testDir: './tests-deferred',
  fullyParallel: true,
  workers: 2,
  retries: 2,
  retryStrategy: 'deferred',
  reporter: [['./reporters/order-reporter.ts']],
  use: { ...devices['Desktop Chrome'] },
});
