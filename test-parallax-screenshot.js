const { chromium } = require('playwright');

(async () => {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({
    viewport: { width: 1920, height: 1080 },
  });

  // Capture console logs
  page.on('console', (msg) => {
    console.log(`[BROWSER ${msg.type()}] ${msg.text()}`);
  });

  // Capture errors
  page.on('pageerror', (err) => {
    console.error(`[BROWSER ERROR] ${err.message}`);
  });

  console.log('Navigating to http://localhost:3000');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });

  // Wait for parallax to initialize
  await page.waitForTimeout(5000);

  console.log('Taking screenshot of hero section...');
  await page.screenshot({
    path: 'test-parallax-hero.png',
    fullPage: false,
    clip: { x: 0, y: 0, width: 1920, height: 900 },
  });

  console.log('Screenshot saved to test-parallax-hero.png');

  // Check if debug overlay exists
  const debugOverlay = await page.$('#parallax-debug');
  if (debugOverlay) {
    console.log('Debug overlay found!');
    await debugOverlay.screenshot({ path: 'test-debug-overlay.png' });
    console.log('Debug overlay screenshot saved');
  } else {
    console.log('WARNING: Debug overlay NOT found!');
  }

  // Check if parallax state exists
  const hasParallaxState = await page.evaluate(() => {
    return window.__anomalyHeroParallax !== undefined;
  });

  if (hasParallaxState) {
    console.log('Parallax state exists!');
    const state = await page.evaluate(() => window.__anomalyHeroParallax);
    console.log('Parallax state:', JSON.stringify(state, null, 2));
  } else {
    console.log('WARNING: Parallax state NOT initialized!');
  }

  await browser.close();
  console.log('\nDone!');
})();
