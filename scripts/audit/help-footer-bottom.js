const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  console.log('=== Footer Position Check ===');
  await page.goto('http://localhost:3000/help', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Scroll to bottom
  await page.evaluate(() => {
    const container = document.querySelector('.help-page-scrollable');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  });
  await page.waitForTimeout(500);

  // Check footer position and CSS
  const footerInfo = await page.evaluate(() => {
    const footer = document.querySelector('footer.landing-footer');
    const scrollContainer = document.querySelector('.help-page-scrollable');

    if (!footer || !scrollContainer) return null;

    const footerRect = footer.getBoundingClientRect();
    const containerRect = scrollContainer.getBoundingClientRect();

    return {
      footerExists: true,
      footerVisible: footer.checkVisibility(),
      position: getComputedStyle(footer).position,
      marginTop: getComputedStyle(footer).marginTop,
      transform: getComputedStyle(footer).transform,
      footerTop: footerRect.top,
      footerBottom: footerRect.bottom,
      containerHeight: containerRect.height,
      containerScrollTop: scrollContainer.scrollTop,
      scrollMax: scrollContainer.scrollHeight - scrollContainer.clientHeight,
      footerAtBottom: Math.abs(footerRect.bottom - containerRect.bottom) < 5,
    };
  });
  console.log('Footer info:', JSON.stringify(footerInfo, null, 2));

  // Screenshot showing footer at bottom
  await page.screenshot({
    path: 'test-results/help-footer-bottom.png',
    fullPage: true,
  });
  console.log('Screenshot saved - footer should be at bottom');

  await browser.close();
})();
