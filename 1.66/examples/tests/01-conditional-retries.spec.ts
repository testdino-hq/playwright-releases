import { test, expect } from '@playwright/test';

// (1.66) Conditional retries: the retry budget depends on the error message.
// The rules live in playwright.config.ts:
//
//   retries: [
//     { count: 1 },                                         // any failure
//     { count: 3, condition: /Target crashed|ECONNRESET|.../ }, // infra noise
//   ]
//
// THE PROBLEM BEFORE 1.66
//   One number for every failure. A browser crash on a busy CI runner and a
//   real broken assertion got the same number of reruns. Teams picked
//   `retries: 2` and real bugs passed on the 2nd try as "flaky".
//
// THE 1.66 SOLUTION
//   Real assertion failures get 1 retry. Crashes and dropped connections get 3.
//   The error message of the LATEST failed attempt picks the rule.
//
// These tests fake the failures with `testInfo.retry` so the run is
// deterministic. Both end green and show up as "flaky" in the report, which
// is exactly what a retried pass is.

test('browser crash gets 3 retries', async ({ page }, testInfo) => {
  // Attempts 0, 1 and 2 "crash". Attempt 3 is the 3rd retry.
  // With a plain `retries: 1` this test would fail.
  if (testInfo.retry < 3)
    throw new Error('Target crashed');

  await page.goto('/');
  await expect(page.getByRole('heading', { name: 'Checkout' })).toBeVisible();
  expect(testInfo.retry).toBe(3);
});

test('normal assertion failure gets 1 retry', async ({ page }, testInfo) => {
  await page.goto('/');

  // Attempt 0 fails a normal assertion, so only the `{ count: 1 }` rule
  // matches. Attempt 1 passes. If it failed again, the test would be marked
  // failed: no 2nd retry, because the message does not match the crash regex.
  const expected = testInfo.retry === 0 ? 'Payment' : 'Checkout';
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(expected, { timeout: 1000 });
  expect(testInfo.retry).toBe(1);
});

// What "the latest attempt decides" means:
//
//   attempt 0: Target crashed      -> budget 3, retry
//   attempt 1: expect(...) failed  -> budget 1, already used 1, STOP, test fails
//
// So a crash can not buy extra reruns for a test that is really broken.
