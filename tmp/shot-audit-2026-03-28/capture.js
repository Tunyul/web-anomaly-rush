const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const out = '/home/tayo/projects/web-anomaly-rush/tmp/shot-audit-2026-03-28';
  fs.mkdirSync(out, { recursive: true });

  const pages = [
    '/',
    '/update',
    '/topup',
    '/login',
    '/dashboard',
    '/help',
    '/support',
    '/terms',
    '/privacy',
    '/refund',
  ];
  const variants = [
    { name: 'desktop', viewport: { width: 1440, height: 2200 } },
    {
      name: 'mobile',
      viewport: { width: 390, height: 1600 },
      isMobile: true,
      deviceScaleFactor: 2,
    },
  ];

  const browser = await chromium.launch({ headless: true });
  const results = [];

  for (const variant of variants) {
    const context = await browser.newContext({
      viewport: variant.viewport,
      isMobile: Boolean(variant.isMobile),
      deviceScaleFactor: variant.deviceScaleFactor || 1,
    });

    for (const pagePath of pages) {
      const page = await context.newPage();
      const url = `http://127.0.0.1:3000${pagePath}`;

      try {
        await page.goto(url, { waitUntil: 'networkidle', timeout: 30000 });
      } catch {
        await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30000 });
        await page.waitForTimeout(1200);
      }

      const name = pagePath === '/' ? 'home' : pagePath.slice(1);
      const file = path.join(out, `${variant.name}-${name}.png`);
      await page.screenshot({ path: file, fullPage: true });

      const meta = await page.evaluate(() => ({
        title: document.title,
        h1: document.querySelector('h1')?.textContent?.trim() || '',
        height: document.documentElement.scrollHeight,
        width: window.innerWidth,
        pathname: location.pathname,
      }));

      results.push({ page: pagePath, variant: variant.name, file, ...meta });
      await page.close();
    }

    await context.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(out, 'meta.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
