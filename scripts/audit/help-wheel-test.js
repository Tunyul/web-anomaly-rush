const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  console.log('=== Test Wheel Scroll on Help Page ===');
  await page.goto('http://localhost:3000/help', { waitUntil: 'networkidle' });

  // Wait for page to fully load
  await page.waitForTimeout(2000);

  // Get initial scroll position
  const initialScrollTop = await page.evaluate(() => {
    const container = document.querySelector('.help-page-scrollable');
    return container ? container.scrollTop : -1;
  });
  console.log(`Initial scrollTop: ${initialScrollTop}px`);

  // Simulate wheel scroll
  await page.mouse.move(400, 400); // Move to center of container
  await page.mouse.wheel(0, 300); // Scroll down 300px

  // Wait for scroll to complete
  await page.waitForTimeout(500);

  // Get scroll position after wheel
  const afterWheelScrollTop = await page.evaluate(() => {
    const container = document.querySelector('.help-page-scrollable');
    return container ? container.scrollTop : -1;
  });
  console.log(`After wheel scroll scrollTop: ${afterWheelScrollTop}px`);

  // Try multiple wheel events
  await page.mouse.wheel(0, 200);
  await page.waitForTimeout(300);
  await page.mouse.wheel(0, 200);
  await page.waitForTimeout(300);

  const finalScrollTop = await page.evaluate(() => {
    const container = document.querySelector('.help-page-scrollable');
    return container ? container.scrollTop : -1;
  });
  console.log(`Final scrollTop after multiple wheels: ${finalScrollTop}px`);

  // Check if Lenis is active
  const lenisActive = await page.evaluate(() => {
    return window.lenis ? window.lenis.isRunning : false;
  });
  console.log(`Lenis active: ${lenisActive}`);

  // Check container scroll properties
  const containerProps = await page.evaluate(() => {
    const container = document.querySelector('.help-page-scrollable');
    if (!container) return null;
    return {
      scrollHeight: container.scrollHeight,
      clientHeight: container.clientHeight,
      scrollTop: container.scrollTop,
      overflowY: getComputedStyle(container).overflowY,
      height: getComputedStyle(container).height,
      canScroll: container.scrollHeight > container.clientHeight,
    };
  });
  console.log('Container properties:', containerProps);

  // Verdict
  if (finalScrollTop > initialScrollTop) {
    console.log('✅ Wheel scroll BERFUNGSI!');
  } else {
    console.log('❌ Wheel scroll TIDAK BERFUNGSI');
    console.log('Kemungkinan Lenis masih blocking atau CSS issue');
  }

  await browser.close();
})();
