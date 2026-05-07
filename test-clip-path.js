const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

  console.log('🔍 Testing dynamic clip-path...\n');
  await page.goto('http://localhost:3000/help');
  await page.waitForLoadState('networkidle');

  // Initial state
  console.log(' Initial State:');
  let state = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const wireframe = document.querySelector('.wireframe-container');
    const computedStyle = getComputedStyle(wireframe);

    return {
      hasOverlap: nav.classList.contains('has-overlap'),
      clipPath: wireframe.style.clipPath || computedStyle.clipPath,
      opacity: parseFloat(computedStyle.opacity),
    };
  });
  console.log('  has-overlap:', state.hasOverlap);
  console.log('  clip-path:', state.clipPath);
  console.log('  opacity:', state.opacity);

  // Scroll 200px
  console.log('\n📜 Scroll 200px:');
  await page.evaluate(() => {
    document.querySelector('.help-page-scrollable').scrollTop = 200;
  });
  await page.waitForTimeout(300);

  state = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const wireframe = document.querySelector('.wireframe-container');
    const container = document.querySelector('.help-page-scrollable');
    const wireframeRect = wireframe.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const relativeTop = wireframeRect.top - containerRect.top;

    return {
      hasOverlap: nav.classList.contains('has-overlap'),
      clipPath: wireframe.style.clipPath,
      relativeTop: relativeTop,
      expectedClip: Math.max(0, 106 - relativeTop),
    };
  });
  console.log('  relativeTop:', state.relativeTop);
  console.log('  has-overlap:', state.hasOverlap);
  console.log('  clip-path:', state.clipPath);
  console.log('  expected clip:', state.expectedClip + 'px');

  // Scroll 500px (max)
  console.log('\n📜 Scroll max:');
  await page.evaluate(() => {
    const main = document.querySelector('.help-page-scrollable');
    main.scrollTop = main.scrollHeight;
  });
  await page.waitForTimeout(300);

  state = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const wireframe = document.querySelector('.wireframe-container');
    const container = document.querySelector('.help-page-scrollable');
    const wireframeRect = wireframe.getBoundingClientRect();
    const containerRect = container.getBoundingClientRect();
    const relativeTop = wireframeRect.top - containerRect.top;

    return {
      hasOverlap: nav.classList.contains('has-overlap'),
      clipPath: wireframe.style.clipPath,
      relativeTop: relativeTop,
      expectedClip: Math.max(0, 106 - relativeTop),
    };
  });
  console.log('  relativeTop:', state.relativeTop);
  console.log('  has-overlap:', state.hasOverlap);
  console.log('  clip-path:', state.clipPath);
  console.log('  expected clip:', state.expectedClip + 'px');

  // Screenshots
  console.log('\n📸 Screenshots...');
  await page.screenshot({ path: '/tmp/help-clip-initial.png', fullPage: false });

  await page.evaluate(() => {
    document.querySelector('.help-page-scrollable').scrollTop = 200;
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/help-clip-scroll200.png', fullPage: false });

  await page.evaluate(() => {
    const main = document.querySelector('.help-page-scrollable');
    main.scrollTop = main.scrollHeight;
  });
  await page.waitForTimeout(300);
  await page.screenshot({ path: '/tmp/help-clip-scrollmax.png', fullPage: false });

  console.log('✅ Done. Screenshots: /tmp/help-clip-*.png');

  await browser.close();
})();
