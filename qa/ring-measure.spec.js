import { test } from '@playwright/test';

// Measure rendered caption/label widths vs each card panel's text budget (W - 74px),
// using the ACTUAL loaded Inter font via canvas measureText.
test('measure ring card text widths vs budget', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false });
    window.requestAnimationFrame = () => 0;
  });
  await page.setViewportSize({ width: 1440, height: 981 });
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  await page.evaluate(() => document.fonts.ready).catch(() => {});

  const report = await page.evaluate(() => {
    const R = 339;
    const arcs = [33.5, 29.2, 38.9, 24, 25, 22]; // card panel arcs (indices 0,1,2,5,9,10)
    const ringCards = [
      { label: 'Scan', caption: 'Members join by QR code' },
      { label: 'Saved', caption: 'Plans in your sheet' },
      { label: 'Remind', caption: 'WhatsApp nudge at expiry' },
      { label: 'Renew', caption: 'Renew plan' },
      { label: 'Track', caption: 'Expiring soon' },
      { label: 'Paid', caption: 'Mark paid' },
    ];
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const rows = [];
    for (let i = 0; i < arcs.length; i++) {
      const W = R * arcs[i] * Math.PI / 180;
      const budget = W - 74;
      const rc = ringCards[i];
      ctx.font = '500 19.5px Inter';
      const labelWpx = ctx.measureText(rc.label).width;
      ctx.font = '400 10.4px Inter';
      const capWpx = ctx.measureText(rc.caption).width;
      rows.push({
        i, panelW: Math.round(W * 100) / 100, budget: Math.round(budget * 100) / 100,
        label: rc.label, labelWpx: Math.round(labelWpx * 100) / 100, labelFits: labelWpx <= budget,
        caption: rc.caption, capWpx: Math.round(capWpx * 100) / 100, capFits: capWpx <= budget,
      });
    }
    return rows;
  });
  // eslint-disable-next-line no-console
  console.table(report);
});
