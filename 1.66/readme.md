# Playwright 1.66: What's New, Explained with Runnable Examples

Playwright 1.66 (released 10 December 2026) makes retries smarter with error-based
retry rules and a new `'deferred'` retry strategy, adds per-project web servers,
`locateOnlyVisible`, browser-profile connections and built-in MP4 recordings in
Chromium. Every example in this folder runs against `@playwright/test@1.66.0`.

Full write-up on the TestDino blog:
[Playwright 1.66 release: error-based retries, deferred retries and project web servers](https://testdino.com/blog/playwright-1-66-release).

Video demo code: [`video-demo/`](./video-demo) runs every chapter of the YouTube video on
1.65 (`before/`) and 1.66 (`after/`) with the same command.

## Run

```bash
cd examples
npm install
npx playwright install chromium
npm test          # 13 passed, 2 flaky (on purpose, see 01-conditional-retries)
```

One feature at a time:

```bash
npm run retries      # conditional retries: 3 retries for a crash, 1 for an assertion
npm run deferred     # prints attempt order: the retry runs after every first attempt
npm run production   # production project: the local web server is NOT started
npm run visible      npm run mp4      npm run quick      npm run breaking
```

## What changed in 1.66

### 1. Conditional retries: retry by error message

- **Problem:** `retries` was one number for every failure. A browser crash on a busy CI
  runner and a real broken assertion got the same reruns, so real bugs passed on the 2nd
  try and were filed as "flaky".
- **Solution:** `retries` (config, project, `describe.configure`) takes a list of rules:
  `[{ count: 1 }, { count: 3, condition: /Target crashed|ECONNRESET/ }]`. The largest
  matching `count` wins, and the latest failed attempt decides which rules match.
- **Use case:** [`playwright.config.ts`](./examples/playwright.config.ts) and
  [`01-conditional-retries`](./examples/tests/01-conditional-retries.spec.ts): a crash is
  retried 3 times, an assertion failure once.

### 2. `retryStrategy: 'deferred'`: first attempts first

- **Problem:** with the default `'immediate'`, retries mix into the run. Under a hard CI
  time limit the budget goes to reruns while untouched tests never start. `'isolated'`
  waits until the end, but runs every retry in 1 worker.
- **Solution:** `'deferred'` queues retries after all tests that have not run yet, and
  still runs them in parallel up to `workers`.
- **Use case:** [`playwright.deferred.config.ts`](./examples/playwright.deferred.config.ts)
  with an [order reporter](./examples/reporters/order-reporter.ts). Measured on 1.66.0
  with 2 workers: `'immediate'` started the retry 4th, `'deferred'` started it 8th, after
  all 7 first attempts.

### 3. Project-specific web servers

- **Problem:** a top-level `webServer` starts for every run, so `--project=production`
  still booted the local app and waited for it.
- **Solution:** `projects[].webServer` starts only when that project, or a project that
  depends on it, is selected. Project servers start after `globalSetup` and stop before
  `globalTeardown`.
- **Use case:** the `local` project owns `node server.mjs`.
  [`03-project-web-server`](./examples/tests/03-project-web-server.spec.ts) runs in
  `production` and checks that `testInfo.project.webServer` is empty and port 5173 is closed.

### 4. `locateOnlyVisible`

- **Problem:** responsive pages keep hidden copies of links and list items in the DOM.
  CSS and text locators matched them, `first()` and `nth()` counted them, and every
  locator needed `.filter({ visible: true })`.
- **Solution:** `test.use({ locateOnlyVisible: true })`, or `newContext({ locateOnlyVisible })`.
  Explicit visibility filters still win. Default `false`.
- **Use case:** [`02-locate-only-visible`](./examples/tests/02-locate-only-visible.spec.ts):
  2 Cart links become 1, `first()` skips a `display:none` item. Turn it on per file first.

### 5. MP4 screencasts in Chromium

- **Problem:** `page.screencast` wrote WebM through an external FFmpeg process. WebM does
  not play everywhere, so clips were converted before sharing.
- **Solution:** a path ending in `.mp4` records AV1 in MP4 with Chromium's own encoder.
  Chromium only, `quality` does not apply. The config `video` option still writes WebM.
- **Use case:** [`04-screencast-mp4`](./examples/tests/04-screencast-mp4.spec.ts) records a
  checkout and checks the `ftyp` box and `av01` brand.

### 6. Connect to a real browser profile

`chromium.connectOverCDP('extension://chrome')` attaches through the Playwright Extension;
you pick the tabs to share. `extension://chrome/Profile 1` picks a profile,
`remote-debugging://msedge` attaches to a browser with remote debugging on. Not in the
examples: it needs a signed-in desktop browser. Keep it out of unattended CI.

### Smaller APIs

| Spec | API | Shows |
| --- | --- | --- |
| [`05-quick-hits`](./examples/tests/05-quick-hits.spec.ts) | `newPage({ background })` | Open a helper tab without bringing it to the front. |
| [`05-quick-hits`](./examples/tests/05-quick-hits.spec.ts) | `getByLabel()` | Works on form-associated custom elements. |
| [`05-quick-hits`](./examples/tests/05-quick-hits.spec.ts) | `testInfo.locks` | Declared locks, inherited ones included. |
| [`05-quick-hits`](./examples/tests/05-quick-hits.spec.ts) | `FullProject.workers` | Project worker limit as a number, `'50%'` resolved. |

Also new, not in the specs: **Blink** mode in the HTML report and Trace Viewer for
screenshot diffs, JUnit `addFileAttribute` and `fileRoot`, `FullProject.webServer`,
`connect({ launchOptions })`, `launchServer({ allowedHosts })`, and
`npx playwright install chrome` on Linux arm64.

## Breaking changes

All covered in [`06-breaking-changes`](./examples/tests/06-breaking-changes.spec.ts).

| Change | Before | Now |
| --- | --- | --- |
| `locator.waitForFunction` async predicate | returned Promise counted as truthy, passed at once | promise is awaited; `false` keeps waiting, rejection fails |
| Aria snapshots | `- textbox "Email"` | `- textbox "Email" [required]`; `<option label>` used as name |
| AI-mode aria snapshots | absolute link URLs | links relative to `document.baseURI`, `/baseURI` on iframes |
| `addCookies({ url })` path | `/api/` | `/api` (RFC 6265 default path) |
| Browsers | Chromium 158 | Chromium 160.0.8195.19, Firefox 162.0, WebKit 27.2 |

## Upgrade or skip

| Situation | Verdict |
| --- | --- |
| CI retries hide real failures, or are not enough for crashes | Upgrade. Use retry rules. |
| CI job with a hard time limit and many retries | Upgrade. Try `retryStrategy: 'deferred'`. |
| Projects that run against staging or production | Upgrade. Move `webServer` onto the local project. |
| Many `filter({ visible: true })` calls | Upgrade. Try `locateOnlyVisible` per file. |
| Stored aria snapshots of forms | Check. Add `[required]` where needed. |
| Async `waitForFunction` predicates | Check. They now really wait. |
| Cookies added with `url` and path-scoped APIs | Check. Set `path` explicitly. |
| None of the above | Skip. Revisit at 1.67. |

## Notes

- Retry rules match the error message of the latest attempt, not the first one.
- `retryStrategy` is config-level only. It is not a project option.
- `FullProject.workers` is `undefined` when the project sets no limit.
- Headless pages always report `visibilityState: 'visible'`, so `background: true` is only
  visible in headed runs.
- Requires Node.js 22, 24 or 26 (Node 20 support was dropped in 1.65).
- 1.65 (5 November 2026, Bun support, `failures` reporter, `-exclusive-` lock) has no
  folder in this repo yet.

## FAQ

**What is new in Playwright 1.66?**
Error-based retry rules, `retryStrategy: 'deferred'`, project-specific web servers,
`locateOnlyVisible`, `connectOverCDP` with `extension://` and `remote-debugging://`, MP4
screencasts in Chromium, Blink mode for screenshot diffs, and `newPage({ background })`.

**How do conditional retries work in Playwright?**
Set `retries` to a list of `{ count, condition }` rules. Rules without a `condition` always
match. The largest matching `count` applies, based on the error of the latest attempt.

**What is the deferred retry strategy?**
`retryStrategy: 'deferred'` runs retries after all first attempts, in parallel up to the
worker limit. `'immediate'` is the default, `'isolated'` runs retries at the end in 1 worker.

**How do I start a web server only for one Playwright project?**
Put `webServer` inside that project in `playwright.config.ts`. It starts only when the
project, or one that depends on it, is selected.

**Should I enable locateOnlyVisible globally?**
Start per file or describe block. It changes what `first()`, `nth()` and counts return.

**Does Playwright still need FFmpeg for recordings?**
Not for `page.screencast` to `.mp4` in Chromium. WebM recordings and config `video` still use it.

**Does Playwright 1.66 have breaking changes?**
Yes: async `waitForFunction` predicates are awaited, aria snapshots show `[required]`,
AI-mode snapshots print relative links, and cookies added with a `url` drop the final slash
from the path.

## Links

- [TestDino blog: Playwright 1.66 release](https://testdino.com/blog/playwright-1-66-release)
- [Release notes](https://playwright.dev/docs/release-notes#version-166)
- [GitHub release v1.66.0](https://github.com/microsoft/playwright/releases/tag/v1.66.0)
- [Conditional retries](https://playwright.dev/docs/test-retries#conditional-retries)
- [Retry strategy](https://playwright.dev/docs/test-retries#retry-strategy)
- [Playwright Skill](https://github.com/testdino-hq/playwright-skill)
