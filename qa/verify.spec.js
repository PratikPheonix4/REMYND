import { test, expect } from '@playwright/test';

const widths = [360, 375, 390, 412, 768, 1024, 1440, 1920];
const heights = { 360: 780, 375: 812, 390: 844, 412: 892, 768: 1024, 1024: 768, 1440: 900, 1920: 1080 };

test('multi-width QA: console errors, horizontal scroll, screenshots', async ({ page }) => {
  await page.context().addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true });
  });
  const jsErrors = [];
  const consoleMsgs = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error' || msg.type() === 'warning') consoleMsgs.push(`${msg.type()}: ${msg.text()}`);
  });
  page.on('pageerror', (e) => jsErrors.push(`pageerror: ${e.message}`));

  for (const w of widths) {
    await page.setViewportSize({ width: w, height: heights[w] });
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(1200);
    const scroll = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, ww: window.innerWidth }));
    const hs = scroll.sw > scroll.ww;
    await page.screenshot({ path: `qa/qa-${w}w.png`, fullPage: true });
    console.log(`${w}w scrollWidth=${scroll.sw} innerWidth=${scroll.ww} horizontalScroll=${hs}`);
    if (hs) jsErrors.push(`${w}w: horizontal scroll (scrollWidth ${scroll.sw} > innerWidth ${scroll.ww})`);
  }
  console.log('CONSOLE MESSAGES (errors/warnings):', JSON.stringify(consoleMsgs, null, 2));
  console.log('JS ERRORS:', JSON.stringify(jsErrors, null, 2));
  expect(jsErrors).toEqual([]);
});
