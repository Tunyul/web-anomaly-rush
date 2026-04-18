const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  await page.screenshot({
    path: '/home/tayo/projects/web-anomaly-rush/section1-final-check.png',
    fullPage: true,
  });

  console.log('✓ Screenshot tersimpan: section1-final-check.png');
  await browser.close();
})();
