# Playwright 1.66 video demo: before (1.65) and after (1.66)

The code from the YouTube video
**Playwright 1.66 Release: Error-Based Retries, Deferred Retries and Everything New**.
Every chapter runs the same test on `@playwright/test` 1.65.2 (`before/`) and 1.66.0
(`after/`), with the same command, so you can see what changed.

- Written guide: [testdino.com/blog/playwright-1-66-release](https://testdino.com/blog/playwright-1-66-release)
- Full 1.66 breakdown and examples: [`../readme.md`](../readme.md), [`../examples`](../examples)
- Demo store: [storedemo.testdino.com](https://storedemo.testdino.com/)

## Setup

Node.js 22, 24 or 26.

```bash
cd before && npm install && npx playwright install chromium && npx playwright --version
cd ../after && npm install && npx playwright install chromium && npx playwright --version
```

## Chapters

Run each command in `before/` and then in `after/`.

| # | Chapter | Command | 1.65 (before) | 1.66 (after) |
| --- | --- | --- | --- | --- |
| 1 | Error-based retries | `npm run retries` | crash: 3 attempts, fails. Real bug: 3 attempts | crash: passes on attempt 4 (flaky). Real bug: 2 attempts |
| 2 | Deferred retries | `npm run deferred` | A's retries run before B to E | B to E run first, then A's retries |
| 2 | Same, with a CI time limit | `npm run deferred:ci` | B to E never run | B to E all pass |
| 3 | Project web servers | `npm run webserver` | local server boots for `production` | no server boots |
| 3 | | `npm run webserver:local` | server boots | server boots |
| 4 | Visible-only locators | `npm run visible` | fails: hidden element counted | passes with `locateOnlyVisible` |
| 5 | Connect to a real profile | `npm run connect` (after only) | | prints the URLs of the tabs you share |
| 6 | MP4 recordings | `npm run mp4` | `checkout.webm` | `checkout.mp4`, opens in QuickTime |
| 7 | JUnit file paths | `npm run junit` | `<testcase>` without `file` | `<testcase file="tests/07-junit.spec.ts">` |
| 7 | Background pages, `getByLabel` | `npm run quick -- --headed` (after only) | | helper tab stays behind |
| 7 | Blink mode | `npm run blink:baseline`, `npm run blink`, `npm run report` (after only) | | expected and actual alternate |
| 8 | Breaking changes | `npm run breaking` | 3 passed, cookie path `/api/` | 8.1 and 8.2 fail, cookie path `/api` |
| 8 | The fixes | `npm run breaking:fixed` (after only) | | 3 passed |

Chapter 1 fakes a browser crash by throwing `Target crashed`. Retry rules match on the error
message, so it behaves like a real crash. Chapter 5 needs the Playwright Extension installed
in Chrome and a person to approve the connection, so it is not for CI.

Results above were checked on Chromium 159 (1.65.2) and Chromium 160 (1.66.0).

## Layout

```
video-demo/
├── before/     @playwright/test 1.65.2, one config per chapter
├── after/      @playwright/test 1.66.0, same configs with the 1.66 change
├── site/       local page for the web server chapter
└── server.mjs  zero-dependency static server (port 3000)
```
