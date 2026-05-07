const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  await page.goto('http://localhost:3000/help');
  await page.waitForLoadState('networkidle');

  // Screenshot initial
  await page.screenshot({ path: '/tmp/help-initial.png', fullPage: false });

  // Scroll down 800px to test overlap
  await page.evaluate(() => window.scrollBy(0, 800));
  await page.waitForTimeout(1000);

  // Screenshot after scroll
  await page.screenshot({ path: '/tmp/help-scrolled.png', fullPage: false });

  // Check if has-overlap class exists
  const hasOverlap = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    return nav ? nav.classList.contains('has-overlap') : false;
  });

  console.log('has-overlap class:', hasOverlap);

  // Check opacity of content wrapper
  const opacity = await page.evaluate(() => {
    const wrapper = document.querySelector('.help-content-wrapper');
    return wrapper ? window.getComputedStyle(wrapper).opacity : 'not found';
  });

  console.log('content wrapper opacity:', opacity);

  await browser.close();
})();
