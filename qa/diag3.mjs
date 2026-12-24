import { webkit, chromium } from "playwright";
import fs from "fs";
import path from "path";
import pixelmatch from "pixelmatch";
import { PNG } from "pngjs";

const BASE = "http://localhost:4173";
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];
const DIR = path.join(process.cwd(), "qa", "webkit-ring");
const SETTLE_MS = 3000;

async function snap(browserName, angle, waitMs) {
  const mod = browserName === "webkit" ? webkit : chromium;
  const browser = await mod.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${BASE}/?angle=${angle}&still`, { waitUntil: "networkidle" });
  await page.waitForTimeout(waitMs);
  // screenshot the .scene element (matches original test)
  const loc = page.locator(".scene");
  const buf = await loc.screenshot();
  fs.writeFileSync(path.join(DIR, `${browserName}-settle${waitMs}-${angle}.png`), buf);
  await page.close();
  await browser.close();
}

function compare(aPath, bPath) {
  const a = PNG.sync.read(fs.readFileSync(aPath));
  const b = PNG.sync.read(fs.readFileSync(bPath));
  const w = Math.min(a.width, b.width), h = Math.min(a.height, b.height);
  const diff = new PNG({ width: w, height: h });
  const count = pixelmatch(a.data, b.data, diff.data, w, h, { threshold: 0.15 });
  return { count, total: w * h, pct: (count / (w * h)) * 100, w, h };
}

async function run() {
  for (const angle of ANGLES) {
    await snap("webkit", angle, SETTLE_MS);
    await snap("chromium", angle, SETTLE_MS);
  }
  console.log(`\nDIFFS after ${SETTLE_MS}ms settle (.scene element):`);
  let worst = 0, worstAngle = 0;
  for (const angle of ANGLES) {
    const c = compare(path.join(DIR, `chromium-settle${SETTLE_MS}-${angle}.png`), path.join(DIR, `webkit-settle${SETTLE_MS}-${angle}.png`));
    if (c.pct > worst) { worst = c.pct; worstAngle = angle; }
    console.log(`angle=${angle}: diff=${c.count}/${c.total} (${c.pct.toFixed(2)}%) size=${c.w}x${c.h}`);
  }
  console.log(`\nWorst: angle=${worstAngle} at ${worst.toFixed(2)}%`);
}
run().then(() => console.log("DONE")).catch((e) => { console.error(e); process.exit(1); });
