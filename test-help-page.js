const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

  console.log('🔍 Testing help page...');
  await page.goto('http://localhost:3000/help');
  await page.waitForLoadState('networkidle');

  // Check initial state
  console.log('\n📊 Initial State:');
  const initialState = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const scrollable = document.querySelector('.help-page-scrollable');
    const wireframe = document.querySelector('.wireframe-container');

    return {
      hasOverlapClass: nav?.classList.contains('has-overlap'),
      scrollTop: scrollable?.scrollTop || 0,
      wireframeTop: wireframe?.getBoundingClientRect().top || 0,
      containerTop: scrollable?.getBoundingClientRect().top || 0,
    };
  });
  console.log('  has-overlap:', initialState.hasOverlapClass);
  console.log('  scrollTop:', initialState.scrollTop);
  console.log('  wireframe relative top:', initialState.wireframeTop - initialState.containerTop);

  // Scroll down 500px
  console.log('\n📜 Scrolling down 500px...');
  await page.evaluate(() => {
    const scrollable = document.querySelector('.help-page-scrollable');
    if (scrollable) scrollable.scrollTop = 500;
  });
  await page.waitForTimeout(500);

  const afterScroll = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const scrollable = document.querySelector('.help-page-scrollable');
    const wireframe = document.querySelector('.wireframe-container');

    return {
      hasOverlapClass: nav?.classList.contains('has-overlap'),
      scrollTop: scrollable?.scrollTop || 0,
      wireframeTop: wireframe?.getBoundingClientRect().top || 0,
      containerTop: scrollable?.getBoundingClientRect().top || 0,
      relativeTop:
        (wireframe?.getBoundingClientRect().top || 0) -
        (scrollable?.getBoundingClientRect().top || 0),
    };
  });
  console.log('  has-overlap:', afterScroll.hasOverlapClass);
  console.log('  scrollTop:', afterScroll.scrollTop);
  console.log('  wireframe relative top:', afterScroll.relativeTop);

  // Scroll more to trigger overlap
  console.log('\n📜 Scrolling down 1200px...');
  await page.evaluate(() => {
    const scrollable = document.querySelector('.help-page-scrollable');
    if (scrollable) scrollable.scrollTop = 1200;
  });
  await page.waitForTimeout(500);

  const deepScroll = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const scrollable = document.querySelector('.help-page-scrollable');
    const wireframe = document.querySelector('.wireframe-container');

    return {
      hasOverlapClass: nav?.classList.contains('has-overlap'),
      scrollTop: scrollable?.scrollTop || 0,
      wireframeTop: wireframe?.getBoundingClientRect().top || 0,
      containerTop: scrollable?.getBoundingClientRect().top || 0,
      relativeTop:
        (wireframe?.getBoundingClientRect().top || 0) -
        (scrollable?.getBoundingClientRect().top || 0),
    };
  });
  console.log('  has-overlap:', deepScroll.hasOverlapClass);
  console.log('  scrollTop:', deepScroll.scrollTop);
  console.log('  wireframe relative top:', deepScroll.relativeTop);

  await browser.close();

  console.log('\n✅ Test complete!');
  console.log('\nExpected behavior:');
  console.log('  - Initial: has-overlap = false');
  console.log('  - After scroll 500px: has-overlap = false (wireframe still below navbar)');
  console.log('  - After scroll 1200px: has-overlap = true (wireframe near navbar)');
})();
