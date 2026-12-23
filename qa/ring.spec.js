import { test, expect } from '@playwright/test';
import fs from 'fs';
import path from 'path';

test.setTimeout(200000);

const WIDTHS = [1440, 1024];
const HEIGHTS = { 1440: 1024, 1024: 768 };
const STEP = 30; // degrees between captured ring angles
const WHATSAPP_LINK = 'https://wa.me/91XXXXXXXXXX?text=Hi%2C%20I%27d%20like%20a%20REMYND%20demo%20for%20my%20gym.';
const SHOT_DIR = path.join(process.cwd(), 'qa', 'ring');

const PA = `(t)=>{const m=/rotateY\\(\\s*(-?\\d+(?:\\.\\d+)?)\\s*deg\\)/.exec(t||'');return m?parseFloat(m[1]):null;}`;

// Runs in the page: assert content rules for every front-facing panel at frozen angle.
function checkAngleBody(spinAngle) {
  const problems = [];
  const pnls = Array.from(document.querySelectorAll('.oh .pnl'));
  for (const pnl of pnls) {
    const phi = parseFloat(pnl.dataset.phi || '0');
    const c = Math.cos((phi + spinAngle) * Math.PI / 180);
    if (c <= 0.2) continue; // back / side panel — stays faded by design, never touched
    const pn = pnl.querySelector('.pn');
    if (!pn) { problems.push({ phi, err: 'no .pn element' }); continue; }
    const prect = pn.getBoundingClientRect();
    const cs = getComputedStyle(pn);
    const bgColor = cs.backgroundColor || '';
    const bgImage = cs.backgroundImage || '';
    if (bgColor === 'rgb(204, 204, 204)' && !/gradient|url\(/i.test(bgImage)) {
      problems.push({ phi, err: 'blank grey background', bgColor });
    }
    const text = (pn.textContent || '').trim();
    let media = false;
    for (const el of pn.querySelectorAll('img, svg, canvas')) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) media = true;
    }
    if (!text && !media) problems.push({ phi, err: 'no visible text/image/svg content' });
    for (const el of pn.querySelectorAll('*')) {
      if (getComputedStyle(el).position !== 'absolute') continue;
      const r = el.getBoundingClientRect();
      if (r.left < prect.left - 1 || r.top < prect.top - 1 ||
          r.right > prect.right + 1 || r.bottom > prect.bottom + 1) {
        problems.push({ phi, err: 'content overflows panel' });
        break;
      }
    }
  }
  return problems;
}

// Pin the ring at a given angle and refresh .bk (back-face) classes. Requires ?still so the RAF loop
// never runs (it is skipped at mount when .still is present).
function setAngle(page, angle) {
  return page.evaluate((a) => {
    const spin = document.querySelector('.oh .spin');
    spin.style.transform = 'rotateY(' + a + 'deg)';
    for (const pnl of document.querySelectorAll('.oh .pnl')) {
      const phi = parseFloat(pnl.dataset.phi || '0');
      const b = Math.cos((phi + a) * Math.PI / 180) < 0.02;
      pnl.classList.toggle('bk', b);
    }
    return a;
  }, angle);
}

test('ring: every front-facing panel carries content at 12 angles x 2 widths', async ({ page }) => {
  await page.context().addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true });
  });
  const jsErrors = [];
  page.on('pageerror', (e) => jsErrors.push(`pageerror: ${e.message}`));
  const consoleErrors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });

  fs.mkdirSync(SHOT_DIR, { recursive: true });
  const failures = [];
  const results = [];

  for (const w of WIDTHS) {
    await page.setViewportSize({ width: w, height: HEIGHTS[w] });
    await page.goto('/?still', { waitUntil: 'networkidle' });
    await page.waitForTimeout(500);
    await setAngle(page, 0);
    await page.waitForTimeout(500); // let .ct opacity transitions settle

    for (let k = 0; k < 12; k++) {
      const angle = (k * STEP) % 360;
      await setAngle(page, angle);
      await page.waitForTimeout(450); // let .ct opacity transitions settle
      const reached = await page.evaluate(`(${PA})(document.querySelector('.oh .spin').style.transform)`);
      const problems = await page.evaluate(`(${checkAngleBody.toString()})(${reached})`);
      problems.forEach((p) => failures.push({ width: w, k, angle: reached, ...p }));
      results.push({ width: w, k, angle: Math.round(reached * 100) / 100, target: angle, problems: problems.length });
      if (w === 1440) {
        await page.screenshot({ path: path.join(SHOT_DIR, `ring-${String(k).padStart(2, '0')}.png`) });
      }
    }
  }

  console.log('RING ANGLE RESULTS:', JSON.stringify(results, null, 2));
  console.log('RING FAILURES:', JSON.stringify(failures, null, 2));
  console.log('JS ERRORS:', JSON.stringify(jsErrors, null, 2));
  console.log('CONSOLE ERRORS:', JSON.stringify(consoleErrors, null, 2));
  expect(jsErrors).toEqual([]);
  expect(consoleErrors).toEqual([]);
  expect(failures).toEqual([]);
});

test('ring: QR tile decodes to the exact WhatsApp URL from site.ts', async ({ page }) => {
  await page.context().addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true });
  });
  await page.goto('/?still', { waitUntil: 'networkidle' });
  await page.addScriptTag({ path: path.join(process.cwd(), 'node_modules', 'jsqr', 'dist', 'jsqr.js') });
  await page.waitForTimeout(500);

  // QR panel lives at phi = -105.2; spin the still ring so it faces front.
  await setAngle(page, 105.2);
  await page.waitForTimeout(500);

  const decoded = await page.evaluate(async () => {
    const spin = document.querySelector('.oh .spin');
    const m = /rotateY\(\s*(-?\d+\.?\d*)\s*deg\)/.exec(spin.style.transform || '');
    const a = m ? parseFloat(m[1]) : 0;
    let target = null;
    for (const pnl of document.querySelectorAll('.oh .pnl')) {
      const phi = parseFloat(pnl.dataset.phi || '0');
      if (Math.cos((phi + a) * Math.PI / 180) <= 0.2) continue;
      const svg = pnl.querySelector('.pn.tile svg');
      if (svg && svg.querySelector('rect[fill="#000000"]')) { target = svg; break; }
    }
    if (!target) return null;
    return new Promise((resolve) => {
      const vb = target.getAttribute('viewBox').split(/\s+/).map(Number);
      const n = +vb[2], svgW = +target.getAttribute('width');
      const canvas = document.createElement('canvas');
      canvas.width = 1000; canvas.height = 1000;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1000, 1000);
      ctx.fillStyle = '#000';
      const b = [];
      for (let i = 0; i <= n; i++) b.push(Math.round(i * 1000 / n));
      for (const rect of target.querySelectorAll('rect')) {
        const c = Math.round(+rect.getAttribute('x') * n / svgW);
        const r = Math.round(+rect.getAttribute('y') * n / svgW);
        ctx.fillRect(b[c], b[r], b[c + 1] - b[c], b[r + 1] - b[r]);
      }
      const id = ctx.getImageData(0, 0, 1000, 1000);
      const code = window.jsQR(id.data, 1000, 1000);
      resolve(code ? code.data : null);
    });
  });

  expect(decoded).toBe(WHATSAPP_LINK);
});
