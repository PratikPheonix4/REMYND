import { test, expect } from '@playwright/test';

const WIDTHS = [1440, 1024];
const ANGLES = [0, 60, 120, 180, 240, 300];

test('ring: freeze at 6 angles, verify no text overflows its .pn panel', async ({ page }) => {
  // Freeze the ring's requestAnimationFrame loop so we can set exact angles.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
    // Freeze the hero ring's requestAnimationFrame loop so we can set exact angles.
    window.requestAnimationFrame = () => 0;
  });

  const results = [];

  for (const W of WIDTHS) {
    await page.setViewportSize({ width: W, height: 981 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready).catch(() => {});

    for (const A of ANGLES) {
      const m = await page.evaluate((angle) => {
        const spin = document.querySelector('.oh .spin');
        if (spin) spin.style.transform = 'rotateY(' + angle + 'deg)';
        const panels = Array.from(document.querySelectorAll('.oh .pnl'));
        let worstOverflow = 0;
        let worst = '';
        let cardCount = 0;
        const details = [];
        for (const pnl of panels) {
          const phi = Number(pnl.dataset.phi || 0);
          const front = Math.cos((phi + angle) * Math.PI / 180) >= 0.02;
          pnl.classList.toggle('bk', !front);
          if (!front) continue;
          const pns = Array.from(pnl.querySelectorAll('.pn.glass'));
          for (const pn of pns) {
            const pr = pn.getBoundingClientRect();
            const b = pn.querySelector('b');
            const s = pn.querySelector('small');
            const rects = [b, s].filter(Boolean);
            for (const el of rects) {
              const r = el.getBoundingClientRect();
              const overX = Math.max(0, r.right - pr.right - 1, pr.left - r.left - 1);
              const overY = Math.max(0, r.bottom - pr.bottom - 1, pr.top - r.top - 1);
              const over = Math.max(overX, overY);
              if (over > worstOverflow) { worstOverflow = over; worst = el.tagName + ' text at panel phi=' + phi; }
              details.push({ kind: el.tagName, phi: Math.round(phi), pnW: pr.width, pnH: pr.height, textW: r.width, overX: Math.round(overX * 100) / 100 });
            }
            if (b || s) cardCount++;
          }
        }
        return { width: window.innerWidth, angle, cardCount, worstOverflow, worst, details };
      }, A);

      await page.screenshot({ path: `qa/ring/${W}w_${A}deg.png`, fullPage: true });
      results.push({ w: W, ...m });
      // eslint-disable-next-line no-console
      console.log(`RING W=${W} angle=${A}: cardCount=${m.cardCount} worstOverflow=${m.worstOverflow}px worst=${m.worst}`);
    }
  }

  // Assertions: zero overflow (>1px) across all widths/angles.
  for (const r of results) {
    expect(r.worstOverflow).toBeLessThanOrEqual(1);
  }

  // Dump all measurements to console for the record.
  // eslint-disable-next-line no-console
  console.log('RING_MEASUREMENTS', JSON.stringify(results, null, 1));
});

test('ring: no template strings, dark text colours, no blank tiles (computed styles)', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
    // Freeze the hero ring's requestAnimationFrame loop so we can set exact angles.
    window.requestAnimationFrame = () => 0;
  });
  await page.setViewportSize({ width: 1440, height: 981 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready).catch(() => {});

  const audit = await page.evaluate(() => {
    // Only count text actually rendered inside ring card panels (<b> label, <small> caption).
    // Whole-page HTML would false-positive on Tailwind `focus:` classes, real copy
    // ("before each plan expires.") and the `.calm` corner CSS class.
    const cards = Array.from(document.querySelectorAll('.oh .pn.glass'));
    const templateLabels = ['Focus','Ideas','Plan','Notes','Calm','Goals'];
    const templateCaptions = ['deep work','capture everything','jot it down','track progress','breathe, reset','turn ideas into action'];
    const found = [];
    for (const pn of cards) {
      const b = pn.querySelector('b'), s = pn.querySelector('small');
      if (b) { const t = b.textContent.trim(); if (templateLabels.includes(t)) found.push('label:' + t); }
      if (s) { const t = s.textContent.trim().toLowerCase(); if (templateCaptions.includes(t)) found.push('caption:' + t); }
    }
    let labelOk = true, capOk = true, bgOk = true;
    let darkTile = 0;
    for (const pn of cards) {
      const pnl = pn.closest('.pnl');
      const back = pnl ? pnl.classList.contains('bk') : false; // back-facing panels stay blank by design
      const b = pn.querySelector('b'), s = pn.querySelector('small');
      if (!back) {
        const cs = getComputedStyle(pn);
        const hasImg = cs.backgroundImage && cs.backgroundImage !== 'none' && !cs.backgroundImage.includes('#ccc');
        if (!hasImg) bgOk = false;
      }
      if (b) { labelOk = labelOk && getComputedStyle(b).color === 'rgb(25, 25, 25)'; }
      if (s) { capOk = capOk && getComputedStyle(s).color === 'rgb(125, 124, 121)'; }
    }
    const tiles = Array.from(document.querySelectorAll('.oh .pn.tile'));
    for (const t of tiles) {
      const cs = getComputedStyle(t);
      if (cs.backgroundImage && cs.backgroundImage.includes('#ccc') && !cs.backgroundImage.includes('linear-gradient')) darkTile++;
    }
    return { templateStrings: found, labelColorDark: labelOk, captionColorDark: capOk, cardBgPresent: bgOk, blankTiles: darkTile, cardCount: cards.length, tileCount: tiles.length };
  });
  // eslint-disable-next-line no-console
  console.log('RING_AUDIT', JSON.stringify(audit));
  expect(audit.templateStrings).toEqual([]);
  expect(audit.labelColorDark).toBe(true);
  expect(audit.captionColorDark).toBe(true);
  expect(audit.cardBgPresent).toBe(true);
  expect(audit.blankTiles).toBe(0);
});
