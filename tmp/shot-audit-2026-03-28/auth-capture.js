const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

(async () => {
  const out = '/home/tayo/projects/web-anomaly-rush/tmp/shot-audit-2026-03-28';
  const session = {
    accessToken:
      'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXNlcm5hbWUiOiJhdWRpdF8yMDI2MDMyOCIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzc0Njc5OTUzLCJleHAiOjE3NzQ2ODM1NTN9.-gXxLjPnqeH0s3klS3U7s9CVgQtbobq8rkXK8m6MwWs',
    user: {
      id: 2,
      username: 'audit_20260328',
      role: 'user',
      email: 'audit_20260328@example.com',
    },
  };

  const targets = ['/dashboard', '/topup'];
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

    await context.addInitScript((payload) => {
      window.localStorage.setItem('auth_session_v1', JSON.stringify(payload));
    }, session);

    for (const target of targets) {
      const page = await context.newPage();
      await page.goto('http://127.0.0.1:3000' + target, {
        waitUntil: 'networkidle',
        timeout: 30000,
      });
      const name = target.slice(1) + '-auth';
      const file = path.join(out, variant.name + '-' + name + '.png');
      await page.screenshot({ path: file, fullPage: true });
      const meta = await page.evaluate(() => ({
        pathname: location.pathname,
        title: document.title,
        h1: document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : '',
        height: document.documentElement.scrollHeight,
      }));
      results.push({ variant: variant.name, target, file, meta });
      await page.close();
    }

    await context.close();
  }

  await browser.close();
  fs.writeFileSync(path.join(out, 'auth-meta.json'), JSON.stringify(results, null, 2));
  console.log(JSON.stringify(results, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
