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
| 1 | Error-based retries | `npm run retries` | network-drop test: 3 tries, fails. Wrong laptop price: 3 tries | network-drop test passes on try 4 (flaky). Wrong price: 2 tries |
| 2 | Deferred retries | `npm run deferred` | checkout retries run before home, products, search, contact | the 4 quick tests run first, then the checkout retries |
| 2 | Same, with a 12 s CI limit | `npm run deferred:ci` | 4 tests did not run | all 4 pass |
| 3 | Project web servers | `npm run webserver` | local server boots for `production` | no server boots |
| 3 | | `npm run webserver:local` | server boots | server boots |
| 4 | Visible-only locators | `npm run visible` | phone menu: clicks the hidden desktop link, times out | clicks the visible link, passes |
| 5 | Connect to a real profile | `npm run connect` (after only) | | prints the URLs of the tabs you share |
| 6 | MP4 recordings | `npm run mp4` | `add-to-cart.webm` | `add-to-cart.mp4`, opens in QuickTime |
| 7 | JUnit file paths | `npm run junit` | `<testcase>` without `file` | `<testcase file="tests/07-junit.spec.ts">` |
| 7 | Background tabs | `npm run quick -- --headed` (after only) | | contact page opens behind the store |
| 7 | Blink mode | `npm run blink:baseline`, `npm run blink`, `npm run report` (after only) | | old and new "Shop Now" button flip in place |
| 8 | Breaking changes | `npm run breaking` | 3 passed, cookie path `/api/` | 8.1 and 8.2 fail, cookie path `/api` |
| 8 | The fixes | `npm run breaking:fixed` (after only) | | 3 passed |

Every test runs against the TestDino demo store, [storedemo.testdino.com](https://storedemo.testdino.com/).

Chapter 1 cuts the network for the first 3 attempts with `page.route`, so the browser gets a
real `net::ERR_CONNECTION_RESET`, like a busy CI machine. Set `STORE_URL` to run the demo against
a local copy of the store. Chapter 5 needs the Playwright Extension installed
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
