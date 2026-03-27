const { chromium } = require('playwright');

const DEFAULT_BASE_URL = process.env.BROWSER_AUDIT_BASE_URL || 'http://127.0.0.1:3000';
const NAV_PAGES = [
  '/',
  '/topup',
  '/login',
  '/help',
  '/support',
  '/terms',
  '/privacy',
  '/refund',
  '/dashboard',
];
const INFO_PAGES = ['/help', '/support', '/terms', '/privacy', '/refund'];
const FOOTER_PAGES = ['/', '/topup', '/help'];

const PRESET = (process.argv[2] || 'full').trim().toLowerCase();

const createUrl = (path) => new URL(path, DEFAULT_BASE_URL).toString();

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const getHeroTitleMetrics = async (page) =>
  page.locator('.hero-title').evaluate((el) => {
    const styles = getComputedStyle(el);
    const rect = el.getBoundingClientRect();
    const parentRect = el.parentElement?.getBoundingClientRect();
    const lineHeight = Number.parseFloat(styles.lineHeight || '0');
    const lines =
      Number.isFinite(lineHeight) && lineHeight > 0
        ? Math.max(1, Math.round(rect.height / lineHeight))
        : 1;

    return {
      text: el.textContent.trim(),
      width: rect.width,
      parentWidth: parentRect?.width ?? null,
      fontSize: styles.fontSize,
      whiteSpace: styles.whiteSpace,
      textWrap: styles.textWrap || styles.getPropertyValue('text-wrap'),
      lines,
    };
  });

const getPageTitleMetrics = async (page) =>
  page
    .locator('.page-title')
    .first()
    .evaluate((el) => {
      const styles = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      const parentRect = el.parentElement?.getBoundingClientRect();
      const lineHeight = Number.parseFloat(styles.lineHeight || '0');
      const lines =
        Number.isFinite(lineHeight) && lineHeight > 0
          ? Math.max(1, Math.round(rect.height / lineHeight))
          : 1;

      return {
        text: el.textContent.trim(),
        width: rect.width,
        parentWidth: parentRect?.width ?? null,
        fontSize: styles.fontSize,
        whiteSpace: styles.whiteSpace,
        textWrap: styles.textWrap || styles.getPropertyValue('text-wrap'),
        lines,
      };
    });

const assertAudit = (condition, message) => {
  if (!condition) {
    throw new Error(message);
  }
};

const auditNavHome = async (browser) => {
  const results = [];

  for (const path of NAV_PAGES) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(createUrl(path), { waitUntil: 'networkidle' });
    const homeHref = await page.locator('.nav-links a').first().getAttribute('href');
    await page.close();

    assertAudit(homeHref === '/', `Home href mismatch on ${path}: expected "/", got "${homeHref}"`);
    results.push({ path, homeHref });
  }

  const landingPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await landingPage.goto(createUrl('/#updateSection'), { waitUntil: 'networkidle' });
  await landingPage.locator('.nav-links a[href="/"]').click();
  await wait(700);
  const finalUrl = landingPage.url();
  await landingPage.close();

  assertAudit(
    finalUrl === createUrl('/'),
    `Landing Home navigation ended at "${finalUrl}" instead of root`,
  );

  return {
    name: 'nav-home',
    baseUrl: DEFAULT_BASE_URL,
    finalUrl,
    results,
  };
};

const auditHeroTitles = async (browser) => {
  const desktopPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await desktopPage.goto(createUrl('/'), { waitUntil: 'networkidle' });
  const desktopSlide1 = await getHeroTitleMetrics(desktopPage);
  await desktopPage.locator('[data-hero-direction="1"]').click();
  await wait(250);
  const desktopSlide2 = await getHeroTitleMetrics(desktopPage);
  await desktopPage.close();

  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await mobilePage.goto(createUrl('/'), { waitUntil: 'networkidle' });
  const mobileSlide1 = await getHeroTitleMetrics(mobilePage);
  await mobilePage.locator('[data-hero-direction="1"]').click();
  await wait(250);
  const mobileSlide2 = await getHeroTitleMetrics(mobilePage);
  await mobilePage.close();

  [desktopSlide1, desktopSlide2, mobileSlide1, mobileSlide2].forEach((entry) => {
    assertAudit(
      entry.lines === 1,
      `Hero title wrapped unexpectedly: "${entry.text}" (${entry.lines} lines)`,
    );
    assertAudit(
      entry.parentWidth === null || entry.width <= entry.parentWidth + 1,
      `Hero title overflowed its column: "${entry.text}" (${entry.width}px > ${entry.parentWidth}px)`,
    );
  });

  return {
    name: 'hero-title',
    baseUrl: DEFAULT_BASE_URL,
    desktop: [desktopSlide1, desktopSlide2],
    mobile: [mobileSlide1, mobileSlide2],
  };
};

const auditInfoPageTitles = async (browser) => {
  const results = [];

  for (const path of INFO_PAGES) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(createUrl(path), { waitUntil: 'networkidle' });
    const metrics = await getPageTitleMetrics(page);
    await page.close();

    assertAudit(
      metrics.lines === 1,
      `Info-page title wrapped unexpectedly on ${path}: "${metrics.text}"`,
    );
    results.push({ path, ...metrics });
  }

  return {
    name: 'info-title',
    baseUrl: DEFAULT_BASE_URL,
    results,
  };
};

const auditFooter = async (browser) => {
  const results = [];

  for (const path of FOOTER_PAGES) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await page.goto(createUrl(path), { waitUntil: 'networkidle' });

    const footerData = await page.locator('[data-shared-footer]').evaluate((footer) => {
      const copyright = footer.querySelector('.site-footer-copyright')?.textContent?.trim() || '';
      const paymentItems = Array.from(footer.querySelectorAll('.site-footer-payment-item')).map(
        (item) => item.textContent.trim(),
      );

      return {
        copyright,
        paymentItems,
      };
    });

    await page.close();

    assertAudit(
      footerData.copyright === 'Copyright © 2026 Wonder World Host Ltd. All Rights Reserved.',
      `Footer copyright mismatch on ${path}: "${footerData.copyright}"`,
    );
    assertAudit(
      footerData.paymentItems.length >= 5,
      `Footer payment list incomplete on ${path}: found ${footerData.paymentItems.length} items`,
    );

    results.push({ path, ...footerData });
  }

  return {
    name: 'footer',
    baseUrl: DEFAULT_BASE_URL,
    results,
  };
};

const runPreset = async (browser) => {
  if (PRESET === 'nav-home') {
    return [await auditNavHome(browser)];
  }

  if (PRESET === 'hero-title') {
    return [await auditHeroTitles(browser)];
  }

  if (PRESET === 'info-title') {
    return [await auditInfoPageTitles(browser)];
  }

  if (PRESET === 'footer') {
    return [await auditFooter(browser)];
  }

  if (PRESET === 'full') {
    return [
      await auditNavHome(browser),
      await auditHeroTitles(browser),
      await auditInfoPageTitles(browser),
      await auditFooter(browser),
    ];
  }

  throw new Error(
    `Unknown preset "${PRESET}". Use one of: full, nav-home, hero-title, info-title, footer.`,
  );
};

(async () => {
  const browser = await chromium.launch({ headless: true });

  try {
    const report = await runPreset(browser);
    console.log(JSON.stringify({ preset: PRESET, baseUrl: DEFAULT_BASE_URL, report }, null, 2));
  } finally {
    await browser.close();
  }
})().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
