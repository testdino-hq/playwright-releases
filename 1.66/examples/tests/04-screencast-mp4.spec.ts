import { test, expect } from '@playwright/test';
import { readFile } from 'node:fs/promises';

// (1.66) MP4 recordings in Chromium.
//
// THE PROBLEM BEFORE 1.66
//   page.screencast wrote WebM only, through an FFmpeg process that Playwright
//   downloads. WebM does not play in every tool (QuickTime, some chat apps),
//   so you converted every clip before sharing it.
//
// THE 1.66 SOLUTION
//   A path ending in `.mp4` records AV1 video in MP4 with Chromium's built-in
//   encoder. No FFmpeg. Chromium only; use `.webm` for other browsers.
//   The `quality` option does not apply to MP4.
//   The `video` option in playwright.config.ts still produces WebM.

test('record an MP4 with page.screencast', async ({ page, browserName }, testInfo) => {
  test.skip(browserName !== 'chromium', 'MP4 screencast is Chromium only');

  const path = testInfo.outputPath('checkout.mp4');
  await page.screencast.start({ path });
  await page.goto('/');
  await page.getByLabel('Email').fill('dino@testdino.com');
  await page.screencast.stop();

  // An MP4 file starts with an `ftyp` box at byte 4, and the AV1 brand
  // `av01` is listed in it.
  const bytes = await readFile(path);
  expect(bytes.subarray(4, 8).toString('ascii')).toBe('ftyp');
  expect(bytes.includes('av01')).toBe(true);
  await testInfo.attach('checkout.mp4', { path, contentType: 'video/mp4' });
});
