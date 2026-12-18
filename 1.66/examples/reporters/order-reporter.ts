import type { Reporter, TestCase, TestResult } from '@playwright/test/reporter';

// Prints the order in which attempts start, to show retryStrategy in action.
export default class OrderReporter implements Reporter {
  private n = 0;

  onTestBegin(test: TestCase, result: TestResult) {
    this.n++;
    console.log(`${String(this.n).padStart(2)}. start  ${test.title.padEnd(16)} (attempt ${result.retry + 1})`);
  }

  onTestEnd(test: TestCase, result: TestResult) {
    if (result.status !== 'passed')
      console.log(`    ${result.status.padEnd(6)} ${test.title} (attempt ${result.retry + 1})`);
  }
}
