import { webkit, chromium } from "playwright";
import fs from "fs";
import path from "path";

const BASE = "http://localhost:4173";
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];
const DIR = path.join(process.cwd(), "qa", "webkit-ring");

async function snap(browserName, angle) {
  const mod = browserName === "webkit" ? webkit : chromium;
  const browser = await mod.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${BASE}/?angle=${angle}&still`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  const buf = await page.locator(".scene").screenshot();
  fs.writeFileSync(path.join(DIR, `${browserName}-${angle}.png`), buf);
  await page.close();
  await browser.close();
}

async function run() {
  for (const angle of ANGLES) {
    await snap("chromium", angle);
    await snap("webkit", angle);
    console.log(`captured angle=${angle}`);
  }
  console.log("DONE");
}
run().then(() => console.log("ok")).catch((e) => { console.error(e); process.exit(1); });
