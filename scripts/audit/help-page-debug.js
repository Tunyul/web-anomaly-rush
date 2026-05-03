const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  console.log('=== Test 1: Navigate to home, click help via footer ===');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });

  // Wait for footer to exist (not necessarily visible)
  await page.waitForSelector('footer.landing-footer', { timeout: 5000, state: 'attached' });
  console.log('✓ Footer loaded on home page');

  // Click help link in footer
  const helpLink = await page.$('footer a[href="/help"]');
  if (helpLink) {
    await helpLink.click();
    console.log('✓ Clicked help link from footer');
  } else {
    console.log('✗ Help link not found in footer');
  }

  // Wait for navigation
  await page.waitForNavigation({ waitUntil: 'networkidle' });
  console.log('✓ Navigated to help page');

  // Check current URL
  const url = page.url();
  console.log(`Current URL: ${url}`);

  // Check if footer exists on help page
  const footerExists = await page.$('footer.landing-footer');
  console.log(`Footer exists on help page: ${!!footerExists}`);

  if (footerExists) {
    const footerText = await page.evaluate(() => {
      const footer = document.querySelector('footer.landing-footer');
      return footer ? footer.innerText.substring(0, 100) : 'No footer';
    });
    console.log(`Footer content: ${footerText}`);
  }

  // Test scroll functionality
  console.log('\n=== Test 2: Scroll functionality ===');
  const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
  const clientHeight = await page.evaluate(() => document.documentElement.clientHeight);
  const scrollTop = await page.evaluate(() => document.documentElement.scrollTop);

  console.log(`Scroll height: ${scrollHeight}px`);
  console.log(`Client height: ${clientHeight}px`);
  console.log(`Current scroll top: ${scrollTop}px`);
  console.log(`Can scroll: ${scrollHeight > clientHeight}`);

  // Try to scroll down
  await page.evaluate(() => {
    window.scrollTo(0, 500);
  });

  await page.waitForTimeout(500);

  const newScrollTop = await page.evaluate(() => document.documentElement.scrollTop);
  console.log(`After scroll attempt - Scroll top: ${newScrollTop}px`);
  console.log(`Scroll worked: ${newScrollTop > 0}`);

  // Take screenshot
  await page.screenshot({
    path: 'test-results/help-page-debug.png',
    fullPage: true,
  });
  console.log('\n✓ Screenshot saved to test-results/help-page-debug.png');

  await browser.close();
})();
