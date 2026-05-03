const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Desktop screenshot
  await page.setViewportSize({ width: 1920, height: 1080 });
  await page.goto('http://localhost:3000/support', { waitUntil: 'networkidle' });
  await page.screenshot({
    path: 'test-results/support-page-desktop.png',
    fullPage: true,
  });
  console.log('✓ Desktop screenshot saved');

  // Mobile screenshot
  await page.setViewportSize({ width: 375, height: 667 });
  await page.goto('http://localhost:3000/support', { waitUntil: 'networkidle' });
  await page.screenshot({
    path: 'test-results/support-page-mobile.png',
    fullPage: true,
  });
  console.log('✓ Mobile screenshot saved');

  await browser.close();
  console.log('✓ All screenshots completed');
})();
