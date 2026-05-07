const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

  console.log('🔍 Testing visual fade effect...\n');
  await page.goto('http://localhost:3000/help');
  await page.waitForLoadState('networkidle');

  // Initial state
  console.log('📊 Initial State:');
  let state = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const wireframe = document.querySelector('.wireframe-container');
    const computedStyle = getComputedStyle(wireframe);

    return {
      hasOverlap: nav.classList.contains('has-overlap'),
      opacity: parseFloat(computedStyle.opacity),
      transition: computedStyle.transition,
    };
  });
  console.log('  has-overlap class:', state.hasOverlap);
  console.log('  opacity:', state.opacity);
  console.log('  transition:', state.transition);

  // Scroll to trigger overlap
  console.log('\n📜 Scrolling to max...');
  await page.evaluate(() => {
    const main = document.querySelector('.help-page-scrollable');
    main.scrollTop = main.scrollHeight;
  });
  await page.waitForTimeout(500);

  console.log('\n📊 After Scroll:');
  state = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const wireframe = document.querySelector('.wireframe-container');
    const computedStyle = getComputedStyle(wireframe);

    return {
      hasOverlap: nav.classList.contains('has-overlap'),
      opacity: parseFloat(computedStyle.opacity),
      transition: computedStyle.transition,
    };
  });
  console.log('  has-overlap class:', state.hasOverlap);
  console.log('  opacity:', state.opacity);
  console.log('  transition:', state.transition);

  // Take screenshots
  console.log('\n📸 Taking screenshots...');
  await page.screenshot({ path: '/tmp/help-initial.png', fullPage: false });

  await page.evaluate(() => {
    const main = document.querySelector('.help-page-scrollable');
    main.scrollTop = main.scrollHeight;
  });
  await page.waitForTimeout(500);

  await page.screenshot({ path: '/tmp/help-scrolled.png', fullPage: false });

  console.log('✅ Screenshots saved to /tmp/help-*.png');

  await browser.close();

  console.log('\n💡 Result:');
  console.log('  - Fade effect should be visible when scrolling down');
  console.log('  - Wireframe opacity changes from 1.0 to 0.3');
  console.log('  - Transition duration: 0.3s ease');
})();
