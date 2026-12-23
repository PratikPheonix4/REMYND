import { chromium } from 'playwright';

const widths = [390, 768, 1440];
const base = 'http://localhost:4173';
const heights = { 390: 844, 768: 1024, 1440: 900 };

const browser = await chromium.launch();
await browser.contexts()[0]?.close();
const context = await browser.newContext();
await context.addInitScript(() => {
  Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true });
});
const page = await context.newPage();

for (const w of widths) {
  await page.setViewportSize({ width: w, height: heights[w] });
  await page.goto(base, { waitUntil: 'networkidle' });
  // let the hero ring animate through several frames
  await page.waitForTimeout(1800);
  await page.screenshot({ path: `qa/before/${w}w.png`, fullPage: true });
  console.log(`captured ${w}w`);
}

await browser.close();
console.log('baseline screenshots complete');
