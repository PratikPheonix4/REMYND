import { test, expect, chromium, webkit } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

test.setTimeout(240000);

const BASE = 'http://localhost:4173';
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];
const VIEWPORT = { width: 1280, height: 800 };
const SHOT_DIR = path.join(process.cwd(), 'qa', 'webkit-ring');

function readPng(buf) {
  return PNG.sync.read(buf);
}

// Crop both images to their common top-left intersection so mismatched sizes
// (browser rounding) don't break pixelmatch.
function commonRegion(img1, img2) {
  const w = Math.min(img1.width, img2.width);
  const h = Math.min(img1.height, img2.height);
  const crop = (img) => {
    const out = new PNG({ width: w, height: h });
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        const s = (y * img.width + x) * 4;
        out.data[i] = img.data[s];
        out.data[i + 1] = img.data[s + 1];
        out.data[i + 2] = img.data[s + 2];
        out.data[i + 3] = img.data[s + 3];
      }
    }
    return out;
  };
  return { a: crop(img1), b: crop(img2), w, h };
}

function compare(buf1, buf2) {
  const img1 = readPng(buf1);
  const img2 = readPng(buf2);
  const { a, b, w, h } = commonRegion(img1, img2);
  const diff = new PNG({ width: w, height: h });
  const count = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.15 });
  return { count, total: w * h, pct: (count / (w * h)) * 100, w, h };
}

test('webkit vs chromium ring pixel diff at 9 frozen angles (1280x800)', async () => {
  fs.mkdirSync(SHOT_DIR, { recursive: true });

  const chromiumBrowser = await chromium.launch();
  const webkitBrowser = await webkit.launch();

  try {
    const results = [];

    for (const angle of ANGLES) {
      const url = `${BASE}/?angle=${angle}&still`;

      const cPage = await chromiumBrowser.newPage();
      await cPage.setViewportSize(VIEWPORT);
      await cPage.goto(url, { waitUntil: 'networkidle' });
      await cPage.waitForTimeout(500);
      const cShot = await cPage.locator('.scene').screenshot();
      await cPage.close();
      fs.writeFileSync(path.join(SHOT_DIR, `chromium-${angle}.png`), cShot);

      const wPage = await webkitBrowser.newPage();
      await wPage.setViewportSize(VIEWPORT);
      await wPage.goto(url, { waitUntil: 'networkidle' });
      await wPage.waitForTimeout(500);
      const wShot = await wPage.locator('.scene').screenshot();
      await wPage.close();
      fs.writeFileSync(path.join(SHOT_DIR, `webkit-${angle}.png`), wShot);

      const cmp = compare(cShot, wShot);
      results.push({ angle, ...cmp });
      console.log(
        `angle=${angle}: diff=${cmp.count}/${cmp.total} (${cmp.pct.toFixed(2)}%) size=${cmp.w}x${cmp.h}`
      );
    }

    console.log('\nWEBKIT VS CHROMIUM DIFF TABLE:');
    console.log(results.map((r) => `  ${r.angle}: ${r.pct.toFixed(2)}%`).join('\n'));

    const worst = results.reduce((m, r) => (r.pct > m.pct ? r : m), results[0]);
    console.log(`\nWorst angle: ${worst.angle} at ${worst.pct.toFixed(2)}%`);

    for (const r of results) {
      expect(r.pct).toBeLessThan(3);
    }
  } finally {
    await chromiumBrowser.close();
    await webkitBrowser.close();
  }
});
