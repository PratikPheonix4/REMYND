import { test } from '@playwright/test';

test('fonts load and are applied', async ({ page }) => {
  await page.context().addInitScript(() => {
    Object.defineProperty(navigator, 'webdriver', { get: () => false, configurable: true });
  });
  await page.goto('/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);

  const fontStatus = await page.evaluate(() => document.fonts.status);
  console.log('document.fonts.status:', fontStatus);

  const h1 = page.locator('.oh .h1');
  const body = page.locator('body');
  const h1Font = await h1.evaluate((el) => getComputedStyle(el).fontFamily);
  const bodyFont = await body.evaluate((el) => getComputedStyle(el).fontFamily);
  const h1Size = await h1.evaluate((el) => getComputedStyle(el).fontSize);
  console.log('h1 font-family:', h1Font);
  console.log('body font-family:', bodyFont);
  console.log('h1 font-size:', h1Size);

  // hero h1 should use Plus Jakarta Sans (display), body should use Inter (sans)
  const h1Ok = /Plus Jakarta Sans/.test(h1Font);
  const bodyOk = /Inter/.test(bodyFont);
  console.log('h1 uses Plus Jakarta Sans:', h1Ok);
  console.log('body uses Inter:', bodyOk);
});
