const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

  await page.goto('http://localhost:3000/help');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(500);

  await page.screenshot({ path: '/tmp/help-skeleton-full.png', fullPage: false });

  console.log('✅ Screenshot saved: /tmp/help-skeleton-full.png');

  await browser.close();
})();
