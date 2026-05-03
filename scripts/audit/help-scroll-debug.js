const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: false });
  const page = await browser.newPage();

  console.log('=== Direct navigation to help page ===');
  await page.goto('http://localhost:3000/help', { waitUntil: 'networkidle' });
  console.log('✓ Loaded help page');

  // Check footer
  const footerExists = await page.$('footer.landing-footer');
  console.log(`Footer exists: ${!!footerExists}`);

  if (footerExists) {
    const footerVisible = await footerExists.isVisible();
    console.log(`Footer visible: ${footerVisible}`);

    const footerHTML = await page.evaluate(() => {
      const footer = document.querySelector('footer.landing-footer');
      return footer ? footer.innerHTML.substring(0, 200) : 'Empty';
    });
    console.log(`Footer HTML: ${footerHTML}`);
  }

  // Check scroll container
  const scrollContainer = await page.$('.help-page-scrollable');
  console.log(`\nScroll container exists: ${!!scrollContainer}`);

  if (scrollContainer) {
    const scrollProps = await page.evaluate(() => {
      const container = document.querySelector('.help-page-scrollable');
      return {
        scrollHeight: container.scrollHeight,
        clientHeight: container.clientHeight,
        scrollTop: container.scrollTop,
        overflowY: getComputedStyle(container).overflowY,
        height: getComputedStyle(container).height,
        canScroll: container.scrollHeight > container.clientHeight,
      };
    });
    console.log('Scroll container properties:', scrollProps);
  }

  // Check body/html scroll
  const docProps = await page.evaluate(() => {
    return {
      htmlScrollHeight: document.documentElement.scrollHeight,
      htmlClientHeight: document.documentElement.clientHeight,
      bodyScrollHeight: document.body.scrollHeight,
      bodyClientHeight: document.body.clientHeight,
      htmlOverflow: getComputedStyle(document.documentElement).overflow,
      bodyOverflow: getComputedStyle(document.body).overflow,
    };
  });
  console.log('\nDocument properties:', docProps);

  // Try scrolling
  await page.evaluate(() => {
    const container = document.querySelector('.help-page-scrollable');
    if (container) {
      container.scrollTop = 500;
      console.log('Scrolled container to 500px');
    }
  });

  await page.waitForTimeout(500);

  const afterScroll = await page.evaluate(() => {
    const container = document.querySelector('.help-page-scrollable');
    return container ? container.scrollTop : 0;
  });
  console.log(`\nAfter scroll - Container scrollTop: ${afterScroll}px`);

  // Screenshot
  await page.screenshot({
    path: 'test-results/help-direct-debug.png',
    fullPage: true,
  });
  console.log('✓ Screenshot saved');

  await browser.close();
})();
