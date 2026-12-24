import { webkit, chromium } from "playwright";
import fs from "fs";
import path from "path";
import { PNG } from "pngjs";

const BASE = "http://localhost:4173";
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];
const DIR = path.join(process.cwd(), "qa", "webkit-ring");

function expectedFront(phi, a) {
  return Math.cos(((phi + a) * Math.PI) / 180) >= 0.02;
}

async function layerOf(page, el) {
  return await page.evaluate((node) => {
    let cur = node;
    while (cur && cur !== document.body) {
      if (cur.classList && cur.classList.contains("ringback")) return "ringback";
      if (cur.classList && cur.classList.contains("ringfront")) return "ringfront";
      cur = cur.parentElement;
    }
    return null;
  }, el);
}

function isBg(r, g, b) {
  return Math.abs(r - 251) < 14 && Math.abs(g - 250) < 14 && Math.abs(b - 247) < 14;
}

async function snap(browserName, angle) {
  const mod = browserName === "webkit" ? webkit : chromium;
  const browser = await mod.launch();
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto(`${BASE}/?angle=${angle}&still`, { waitUntil: "networkidle" });
  await page.waitForTimeout(700);
  await page.screenshot({ path: path.join(DIR, `${browserName}-v2-${angle}.png`) });
  await page.close();
  await browser.close();
}

async function run() {
  // 1) capture both engines
  for (const angle of ANGLES) {
    await snap("webkit", angle);
    await snap("chromium", angle);
  }
  // 2) get panel centers from WebKit DOM + compare pixels at each center
  const wkBrowser = await webkit.launch();
  const page = await wkBrowser.newPage();
  await page.setViewportSize({ width: 1280, height: 800 });
  const overall = {};
  for (const angle of ANGLES) {
    await page.goto(`${BASE}/?angle=${angle}&still`, { waitUntil: "networkidle" });
    await page.waitForTimeout(700);
    const pnls = await page.locator(".pnl").elementHandles();
    const wk = PNG.sync.read(fs.readFileSync(path.join(DIR, `webkit-v2-${angle}.png`)));
    const ch = PNG.sync.read(fs.readFileSync(path.join(DIR, `chromium-v2-${angle}.png`)));
    let webkitMissing = 0, chromiumMissing = 0, bothOk = 0;
    const details = [];
    for (const pnl of pnls) {
      const phi = parseFloat(await pnl.getAttribute("data-phi"));
      const hasBk = await pnl.evaluate((n) => n.classList.contains("bk"));
      const layer = await layerOf(page, pnl);
      const box = await pnl.boundingBox();
      if (!box) continue;
      const cx = Math.round(box.x + box.width / 2);
      const cy = Math.round(box.y + box.height / 2);
      const wkPx = sample(wk, cx, cy);
      const chPx = sample(ch, cx, cy);
      const wkEmpty = isBg(wkPx.r, wkPx.g, wkPx.b);
      const chEmpty = isBg(chPx.r, chPx.g, chPx.b);
      let state = "bothOk";
      if (wkEmpty && !chEmpty) { state = "WEBKIT_MISSING"; webkitMissing++; }
      else if (!wkEmpty && chEmpty) { state = "CHROMIUM_MISSING"; chromiumMissing++; }
      else { bothOk++; }
      details.push({ phi: phi.toFixed(1), layer, hasBk, expFront: expectedFront(phi, angle), state,
        wk: [wkPx.r, wkPx.g, wkPx.b], ch: [chPx.r, chPx.g, chPx.b], box: [Math.round(box.x), Math.round(box.y), Math.round(box.width), Math.round(box.height)] });
    }
    overall[angle] = { webkitMissing, chromiumMissing, bothOk, details };
    console.log(`angle=${angle}: WEBKIT_MISSING=${webkitMissing} CHROMIUM_MISSING=${chromiumMissing} bothOk=${bothOk}`);
  }
  await page.close();
  await wkBrowser.close();
  fs.writeFileSync(path.join(DIR, "panel-diagnostic.json"), JSON.stringify(overall, null, 1));
  console.log("\nSAVED qa/webkit-ring/panel-diagnostic.json");
}
function sample(img, cx, cy) {
  const x = Math.min(Math.max(Math.round(cx), 0), img.width - 1);
  const y = Math.min(Math.max(Math.round(cy), 0), img.height - 1);
  const i = (y * img.width + x) * 4;
  return { r: img.data[i], g: img.data[i + 1], b: img.data[i + 2] };
}
run().then(() => console.log("DONE")).catch((e) => { console.error(e); process.exit(1); });
