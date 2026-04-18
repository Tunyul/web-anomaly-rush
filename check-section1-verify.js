const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1920, height: 1080 } });

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);

  // Cek layout dan properties elemen
  const result = await page.evaluate(() => {
    const heroLayout = document.querySelector('.hero-layout');
    const heroContent = document.querySelector('.hero-content');
    const heroCharacter = document.querySelector('.hero-character-zone');
    const googleBadge = document.querySelector('.store-badge:first-child img');
    const appleBadge = document.querySelector('.store-badge:last-child img');

    const getStyle = (el) => {
      if (!el) return null;
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return {
        exists: true,
        opacity: parseFloat(style.opacity),
        display: style.display,
        width: rect.width,
        height: rect.height,
        naturalWidth: el.naturalWidth || null,
        naturalHeight: el.naturalHeight || null,
      };
    };

    return {
      heroLayout: getStyle(heroLayout),
      heroContent: getStyle(heroContent),
      heroCharacter: getStyle(heroCharacter),
      googleBadge: getStyle(googleBadge),
      appleBadge: getStyle(appleBadge),
      pageTitle: document.querySelector('.hero-title')?.textContent || 'Not found',
    };
  });

  console.log('\n=== SECTION 1 LAYOUT CHECK ===\n');
  console.log('Hero Layout:', JSON.stringify(result.heroLayout, null, 2));
  console.log('\nHero Content:', JSON.stringify(result.heroContent, null, 2));
  console.log('\nHero Character Zone:', JSON.stringify(result.heroCharacter, null, 2));
  console.log('\nGoogle Play Badge:', JSON.stringify(result.googleBadge, null, 2));
  console.log('\nApp Store Badge:', JSON.stringify(result.appleBadge, null, 2));
  console.log('\nPage Title:', result.pageTitle);

  // Validasi
  console.log('\n=== VALIDATION ===');
  const checks = [
    { name: 'Hero layout visible', pass: result.heroLayout?.opacity === 1 },
    { name: 'Hero content visible', pass: result.heroContent?.opacity === 1 },
    { name: 'Google Play badge loaded', pass: result.googleBadge?.naturalWidth > 0 },
    { name: 'App Store badge loaded', pass: result.appleBadge?.naturalWidth > 0 },
    {
      name: 'Both badges same width',
      pass: result.googleBadge?.width === result.appleBadge?.width,
    },
    {
      name: 'Both badges same height',
      pass: result.googleBadge?.height === result.appleBadge?.height,
    },
  ];

  checks.forEach((check) => {
    const icon = check.pass ? '✓' : '✗';
    console.log(`${icon} ${check.name}: ${check.pass ? 'PASS' : 'FAIL'}`);
  });

  await browser.close();
})();
