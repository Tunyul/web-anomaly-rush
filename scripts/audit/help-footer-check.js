const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  console.log('=== Footer Visibility Check ===');
  await page.goto('http://localhost:3000/help', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Check footer position relative to scrollable container
  const footerPosition = await page.evaluate(() => {
    const footer = document.querySelector('footer.landing-footer');
    const scrollContainer = document.querySelector('.help-page-scrollable');

    if (!footer || !scrollContainer) return null;

    const footerRect = footer.getBoundingClientRect();
    const containerRect = scrollContainer.getBoundingClientRect();

    return {
      footerExists: true,
      footerVisible: footer.checkVisibility(),
      footerInViewport:
        footerRect.top >= containerRect.top && footerRect.bottom <= containerRect.bottom,
      footerPositionTop: footerRect.top,
      footerPositionBottom: footerRect.bottom,
      containerHeight: containerRect.height,
      containerScrollTop: scrollContainer.scrollTop,
      scrollContainerHeight: scrollContainer.scrollHeight,
      footerParent: footer.parentElement?.className || 'no parent',
      isInScrollableContainer: scrollContainer.contains(footer),
    };
  });
  console.log('Footer position:', JSON.stringify(footerPosition, null, 2));

  // Scroll to bottom and check footer
  await page.evaluate(() => {
    const container = document.querySelector('.help-page-scrollable');
    if (container) {
      container.scrollTop = container.scrollHeight;
    }
  });
  await page.waitForTimeout(500);

  const afterScrollPosition = await page.evaluate(() => {
    const footer = document.querySelector('footer.landing-footer');
    const scrollContainer = document.querySelector('.help-page-scrollable');

    if (!footer || !scrollContainer) return null;

    const footerRect = footer.getBoundingClientRect();
    const containerRect = scrollContainer.getBoundingClientRect();

    return {
      footerVisible: footer.checkVisibility(),
      footerInViewport:
        footerRect.top >= containerRect.top && footerRect.bottom <= containerRect.bottom,
      scrollTop: scrollContainer.scrollTop,
      scrollMax: scrollContainer.scrollHeight - scrollContainer.clientHeight,
    };
  });
  console.log('After scroll to bottom:', JSON.stringify(afterScrollPosition, null, 2));

  // Check footer CSS
  const footerCSS = await page.evaluate(() => {
    const footer = document.querySelector('footer.landing-footer');
    if (!footer) return null;
    const styles = getComputedStyle(footer);
    return {
      display: styles.display,
      visibility: styles.visibility,
      opacity: styles.opacity,
      height: styles.height,
      maxHeight: styles.maxHeight,
      overflow: styles.overflow,
      position: styles.position,
      marginTop: styles.marginTop,
      marginBottom: styles.marginBottom,
    };
  });
  console.log('Footer CSS:', JSON.stringify(footerCSS, null, 2));

  // Screenshot after scroll
  await page.screenshot({
    path: 'test-results/help-footer-check.png',
    fullPage: true,
  });
  console.log('Screenshot saved');

  await browser.close();
})();
