import { webkit, chromium } from "playwright";
import fs from "fs";
import path from "path";
import { PNG } from "pngjs";

const BASE = "http://localhost:4173";
const ANGLES = [0, 40, 80, 120, 160, 200, 240, 280, 320];
const DIR = path.join(process.cwd(), "qa", "webkit-ring");

function isBg(r, g, b) {
  return Math.abs(r - 251) < 14 && Math.abs(g - 250) < 14 && Math.abs(b - 247) < 14;
}
function sample(img, cx, cy) {
  const x = Math.min(Math.max(Math.round(cx), 0), img.width - 1);
  const y = Math.min(Math.max(Math.round(cy), 0), img.height - 1);
  const i = (y * img.width + x) * 4;
  return { r: img.data[i], g: img.data[i + 1], b: img.data[i + 2] };
}

async function run() {
  const wkBrowser = await webkit.launch();
  const chBrowser = await chromium.launch();
  try {
    for (const angle of ANGLES) {
      const wkPage = await wkBrowser.newPage();
      await wkPage.setViewportSize({ width: 1280, height: 800 });
      await wkPage.goto(`${BASE}/?angle=${angle}&still`, { waitUntil: "networkidle" });
      await wkPage.waitForTimeout(700);
      const wkBuf = await wkPage.locator(".scene").screenshot();
      const strips = await wkPage.locator(".st").elementHandles();
      const stripInfo = [];
      for (const st of strips) {
        const box = await st.boundingBox();
        const pnl = await st.evaluateHandle((n) => n.closest(".pnl"));
        const phi = pnl ? await pnl.evaluate((n) => n.getAttribute("data-phi")) : null;
        const hasBk = pnl ? await pnl.evaluate((n) => n.classList.contains("bk")) : false;
        stripInfo.push({ box, phi: phi ? parseFloat(phi) : null, hasBk });
      }
      await wkPage.close();

      const chPage = await chBrowser.newPage();
      await chPage.setViewportSize({ width: 1280, height: 800 });
      await chPage.goto(`${BASE}/?angle=${angle}&still`, { waitUntil: "networkidle" });
      await chPage.waitForTimeout(700);
      const chBuf = await chPage.locator(".scene").screenshot();
      await chPage.close();

      const wk = PNG.sync.read(wkBuf);
      const ch = PNG.sync.read(chBuf);
      let wkMissing = 0, chMissing = 0, bothOk = 0, bothBg = 0;
      const bad = [];
      for (const s of stripInfo) {
        if (!s.box || s.box.width < 1 || s.box.height < 1) continue;
        const cx = Math.round(s.box.x + s.box.width / 2);
        const cy = Math.round(s.box.y + s.box.height / 2);
        const w = sample(wk, cx, cy);
        const c = sample(ch, cx, cy);
        const wkEmpty = isBg(w.r, w.g, w.b);
        const chEmpty = isBg(c.r, c.g, c.b);
        if (wkEmpty && !chEmpty) { wkMissing++; bad.push({ kind: "WK_MISSING", phi: s.phi, bk: s.hasBk, box: [Math.round(s.box.x), Math.round(s.box.y), Math.round(s.box.width), Math.round(s.box.height)], wk: [w.r, w.g, w.b], ch: [c.r, c.g, c.b] }); }
        else if (!wkEmpty && chEmpty) { chMissing++; bad.push({ kind: "CH_MISSING", phi: s.phi, bk: s.hasBk, box: [Math.round(s.box.x), Math.round(s.box.y), Math.round(s.box.width), Math.round(s.box.height)], wk: [w.r, w.g, w.b], ch: [c.r, c.g, c.b] }); }
        else if (wkEmpty && chEmpty) { bothBg++; }
        else { bothOk++; }
      }
      console.log(`angle=${angle}: strips=${stripInfo.length} bothOk=${bothOk} bothBg=${bothBg} WK_MISSING=${wkMissing} CH_MISSING=${chMissing}`);
      for (const b of bad.slice(0, 8)) {
        console.log(`   ${b.kind} phi=${b.phi} bk=${b.bk} box=[${b.box.join(",")}] wk=[${b.wk.join(",")}] ch=[${b.ch.join(",")}]`);
      }
    }
  } finally { await wkBrowser.close(); await chBrowser.close(); }
}
run().then(() => console.log("DONE")).catch((e) => { console.error(e); process.exit(1); });
