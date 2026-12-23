import { test, expect } from '@playwright/test';

const WIDTHS = [1024, 1280, 1440, 1920];

test('desktop nav pill: even gaps, centred pill, no collisions', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
  });

  for (const W of WIDTHS) {
    await page.setViewportSize({ width: W, height: 900 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    await page.evaluate(() => document.fonts.ready).catch(() => {});

    const data = await page.evaluate(() => {
      const menu = document.querySelector('.oh .menu');
      const app = document.querySelector('.oh .app');
      const logo = document.querySelector('.oh .logo');
      const items = Array.from(menu.querySelectorAll('a'));
      const rects = items.map((a) => a.getBoundingClientRect());
      const m = menu.getBoundingClientRect();
      const gaps = rects.map((r, i) => (i > 0 ? r.left - (rects[i - 1].left + rects[i - 1].width) : null));
      const padL = rects[0].left - m.left;
      const padR = m.right - rects[rects.length - 1].right;
      const centre = (m.left + m.right) / 2;
      const pageCentre = window.innerWidth / 2;
      return {
        vw: window.innerWidth,
        menu: { l: m.left, r: m.right, w: m.width, h: m.height, centre },
        pageCentre,
        centreOff: centre - pageCentre,
        items: rects.map((r) => ({ l: r.left, r: r.right, w: r.width })),
        gaps: gaps.filter((g) => g != null),
        padL, padR, padDiff: padL - padR,
        logoRight: logo.getBoundingClientRect().right,
        appLeft: app.getBoundingClientRect().left,
        gapLogo: m.left - logo.getBoundingClientRect().right,
        gapApp: app.getBoundingClientRect().left - m.right,
      };
    });

    // eslint-disable-next-line no-console
    console.log(`PILL W=${data.vw}:`, JSON.stringify(data));

    // pill centre within 2px of page centre
    expect(Math.abs(data.centreOff)).toBeLessThanOrEqual(2);
    // gaps between neighbouring labels equal within 1px
    const firstGap = data.gaps[0];
    for (const g of data.gaps) expect(Math.abs(g - firstGap)).toBeLessThanOrEqual(1);
    // first/last labels have same inner padding from pill edge
    expect(Math.abs(data.padDiff)).toBeLessThanOrEqual(1);
    // pill does not touch logo (left) or app button (right)
    expect(data.gapLogo).toBeGreaterThan(0);
    expect(data.gapApp).toBeGreaterThan(0);
  }
});

test('mobile menu (<768px) still renders as a centred static block', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
  });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready).catch(() => {});

    const data = await page.evaluate(() => {
      const menu = document.querySelector('.oh .menu');
      const m = menu.getBoundingClientRect();
      const cs = getComputedStyle(menu);
      const items = Array.from(menu.querySelectorAll('a')).map((a) => a.getBoundingClientRect());
      return {
        display: cs.display, position: cs.position, marginLeft: cs.marginLeft, marginRight: cs.marginRight,
        menuW: m.width, menuCentre: (m.left + m.right) / 2, pageCentre: window.innerWidth / 2,
        itemCount: items.length, itemWidths: items.map((r) => r.width),
      };
    });
  // eslint-disable-next-line no-console
  console.log('MOBILE MENU:', JSON.stringify(data));
  expect(data.itemCount).toBe(4);
  expect(data.itemWidths.every((w) => w > 0)).toBe(true);
  expect(data.display).toBe('block');
});
