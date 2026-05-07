const { chromium } = require('@playwright/test');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });

  console.log('🔍 Analyzing help page structure...\n');
  await page.goto('http://localhost:3000/help');
  await page.waitForLoadState('networkidle');

  // Get detailed structure info
  const structure = await page.evaluate(() => {
    const nav = document.querySelector('.portal-nav');
    const main = document.querySelector('.help-page-scrollable');
    const wrapper = document.querySelector('.help-content-wrapper');
    const container = document.querySelector('.help-page-scrollable .container');
    const wireframe = document.querySelector('.wireframe-container');

    return {
      nav: {
        position: getComputedStyle(nav).position,
        top: getComputedStyle(nav).top,
        height: nav.getBoundingClientRect().height,
        zIndex: getComputedStyle(nav).zIndex,
      },
      main: {
        height: main.getBoundingClientRect().height,
        scrollTop: main.scrollTop,
        scrollHeight: main.scrollHeight,
        overflowY: getComputedStyle(main).overflowY,
        paddingTop: getComputedStyle(main).paddingTop,
      },
      wrapper: {
        paddingTop: getComputedStyle(wrapper).paddingTop,
        height: wrapper.getBoundingClientRect().height,
      },
      container: {
        paddingTop: getComputedStyle(container).paddingTop,
        offsetTop: container.offsetTop,
      },
      wireframe: {
        offsetTop: wireframe.offsetTop,
        height: wireframe.getBoundingClientRect().height,
        topRelativeToMain: wireframe.getBoundingClientRect().top - main.getBoundingClientRect().top,
      },
    };
  });

  console.log('Navbar:', structure.nav);
  console.log('\nMain (.help-page-scrollable):', structure.main);
  console.log('\nWrapper (.help-content-wrapper):', structure.wrapper);
  console.log('\nContainer:', structure.container);
  console.log('\nWireframe:', structure.wireframe);

  console.log('\n\n💡 Analysis:');
  console.log(`- Wireframe starts at offsetTop: ${structure.wireframe.offsetTop}px`);
  console.log(`- Content wrapper padding-top: ${structure.wrapper.paddingTop}`);
  console.log(`- Container padding-top: ${structure.container.paddingTop}`);
  console.log(
    `- Total offset before wireframe: ${parseInt(structure.wrapper.paddingTop) + parseInt(structure.container.paddingTop)}px`,
  );
  console.log(`- Wireframe relative to main (initial): ${structure.wireframe.topRelativeToMain}px`);

  // Scroll and check again
  console.log('\n\n📜 Scrolling to 500px...');
  await page.evaluate(() => {
    const main = document.querySelector('.help-page-scrollable');
    main.scrollTop = 500;
  });
  await page.waitForTimeout(300);

  const afterScroll = await page.evaluate(() => {
    const main = document.querySelector('.help-page-scrollable');
    const wireframe = document.querySelector('.wireframe-container');

    return {
      scrollTop: main.scrollTop,
      wireframeRelativeTop:
        wireframe.getBoundingClientRect().top - main.getBoundingClientRect().top,
    };
  });

  console.log(`- Actual scrollTop: ${afterScroll.scrollTop}px`);
  console.log(`- Wireframe relative top after scroll: ${afterScroll.wireframeRelativeTop}px`);

  await browser.close();
})();
