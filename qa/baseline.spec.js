import { test } from '@playwright/test';

const widths = [390, 768, 1440];

test('baseline screenshots @ 390/768/1440 (webdriver=false so ring animates)', async ({ page }) => {
  await page.context().addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true });
  });
  for (const w of widths) {
    await page.setViewportSize({
      width: w,
      height: w === 390 ? 844 : w === 768 ? 1024 : 900,
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    // let the hero ring animate through several frames
    await page.waitForTimeout(1800);
    await page.screenshot({ path: `qa/before/${w}w.png`, fullPage: true });
  }
});
