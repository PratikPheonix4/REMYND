import { webkit, chromium } from "playwright";

const BASE = "http://localhost:4173";
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];

// Expected: strip faces viewer (front layer) when cos(worldAngle) >= 0.02
function expectedFront(phi, a) {
  return Math.cos(((phi + a) * Math.PI) / 180) >= 0.02;
}

async function layerOf(page, el) {
  // Walk up to find whether this .pnl is inside .ringback or .ringfront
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

async function run() {
  const wkBrowser = await webkit.launch();
  const chBrowser = await chromium.launch();
  try {
    for (const angle of ANGLES) {
      const url = `${BASE}/?angle=${angle}&still`;
      const wPage = await wkBrowser.newPage();
      await wPage.setViewportSize({ width: 1280, height: 800 });
      await wPage.goto(url, { waitUntil: "networkidle" });
      await wPage.waitForTimeout(700);
      await wPage.screenshot({ path: `qa/webkit-ring/wk-${angle}.png`, fullPage: false });

      // DOM layering inspection in WebKit
      const pnls = await wPage.locator(".pnl").elementHandles();
      const report = [];
      for (const pnl of pnls) {
        const phi = parseFloat(await pnl.getAttribute("data-phi"));
        const hasBk = await pnl.evaluate((n) => n.classList.contains("bk"));
        const layer = await layerOf(wPage, pnl);
        const box = await pnl.boundingBox();
        const expFront = expectedFront(phi, angle);
        const expLayer = expFront ? "ringfront" : "ringback";
        const expBk = !expFront;
        const ok = layer === expLayer && hasBk === expBk;
        report.push({
          phi: phi.toFixed(1),
          layer, hasBk, expLayer, expBk, ok,
          box: box ? { x: Math.round(box.x), y: Math.round(box.y), w: Math.round(box.width), h: Math.round(box.height) } : null,
        });
      }
      const mismatches = report.filter((r) => !r.ok);
      console.log(`\n=== angle=${angle} WebKit DOM ===`);
      console.log(`pnls=${report.length} mismatches=${mismatches.length}`);
      for (const m of mismatches) {
        console.log(`  phi=${m.phi} layer=${m.layer} hasBk=${m.hasBk} | expect layer=${m.expLayer} bk=${m.expBk} | box=${JSON.stringify(m.box)}`);
      }
      // mirrored check: any strip facing away but not hidden
      const visibleBack = report.filter((r) => !r.expFront && r.hasBk === false);
      if (visibleBack.length) console.log(`  !! VISIBLE BACK-FACING STRIPS (mirror risk):`, visibleBack.map((r) => r.phi).join(","));

      await wPage.close();

      const cPage = await chBrowser.newPage();
      await cPage.setViewportSize({ width: 1280, height: 800 });
      await cPage.goto(url, { waitUntil: "networkidle" });
      await cPage.waitForTimeout(700);
      await cPage.screenshot({ path: `qa/webkit-ring/ch-${angle}.png`, fullPage: false });
      await cPage.close();
    }
  } finally {
    await wkBrowser.close();
    await chBrowser.close();
  }
}

run().then(() => console.log("\nDONE")).catch((e) => { console.error(e); process.exit(1); });
