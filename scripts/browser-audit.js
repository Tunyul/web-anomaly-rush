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
const SHARED_NAV_SOURCE_PAGES = [
  '/topup',
  '/login',
  '/dashboard',
  '/help',
  '/support',
  '/terms',
  '/privacy',
  '/refund',
];
const CROSS_PAGE_NAV_CASES = [
  ['/topup', '/jalur', 'signalSection', '/jalur'],
  ['/topup', '/anomali', 'anomalySection', '/anomali'],
  ['/help', '/sorotan', 'spotlightSection', '/sorotan'],
];
const DIRECT_LANDING_ROUTE_CASES = [
  ['/jalur', 'signalSection', '/jalur', '/jalur'],
  ['/anomali', 'anomalySection', '/anomali', '/anomali'],
  ['/sorotan', 'spotlightSection', '/sorotan', '/sorotan'],
  ['/update', 'updateSection', '/update', '/sorotan'],
];
const INFO_PAGES = ['/help', '/support', '/terms', '/privacy', '/refund'];
const FOOTER_PAGES = ['/', '/topup', '/help'];
const LANDING_SECTION_LINKS = [
  ['/jalur', 'signalSection'],
  ['/anomali', 'anomalySection'],
  ['/sorotan', 'spotlightSection'],
];

const PRESET = (process.argv[2] || 'full').trim().toLowerCase();

const createUrl = (path) => new URL(path, DEFAULT_BASE_URL).toString();

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

const gotoPortalPage = async (page, path, readySelector = 'body') => {
  await page.goto(createUrl(path), { waitUntil: 'domcontentloaded' });
  await page.waitForSelector(readySelector, { timeout: 10000 });
  await wait(250);
};

const isSettledUnderNavbar = (targetTop, navBottom) =>
  targetTop !== null &&
  navBottom !== null &&
  targetTop >= navBottom - 24 &&
  targetTop <= navBottom + 72;

const fetchPortalHtml = async (path) => {
  const response = await fetch(createUrl(path));
  assertAudit(response.ok, `Failed to fetch source HTML for ${path}: ${response.status}`);
  return response.text();
};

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
    await gotoPortalPage(page, path, '.nav-links > a[href]');
    const homeHref = await page.locator('.nav-links a').first().getAttribute('href');
    await page.close();

    assertAudit(homeHref === '/', `Home href mismatch on ${path}: expected "/", got "${homeHref}"`);
    results.push({ path, homeHref });
  }

  const landingPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await gotoPortalPage(landingPage, '/update', '.nav-links > a[href="/"]');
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

const auditSharedNavSource = async () => {
  const results = [];

  for (const path of SHARED_NAV_SOURCE_PAGES) {
    const html = await fetchPortalHtml(path);

    assertAudit(html.includes('/jalur'), `Static nav source is missing /jalur on ${path}`);
    assertAudit(html.includes('/anomali'), `Static nav source is missing /anomali on ${path}`);
    assertAudit(html.includes('/sorotan'), `Static nav source is missing /sorotan on ${path}`);

    results.push({
      path,
      hasSignal: html.includes('/jalur'),
      hasAnomaly: html.includes('/anomali'),
      hasSpotlight: html.includes('/sorotan'),
    });
  }

  return {
    name: 'nav-source',
    baseUrl: DEFAULT_BASE_URL,
    results,
  };
};

const auditCrossPageNavSections = async (browser) => {
  const results = [];

  for (const [fromPath, href, targetId, expectedPath] of CROSS_PAGE_NAV_CASES) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await gotoPortalPage(page, fromPath, `.nav-links > a[href="${href}"]`);
    await page.locator(`.nav-links > a[href="${href}"]`).click();
    await page.waitForURL((url) => url.pathname === expectedPath, { timeout: 10000 });
    await page.waitForSelector(`#${targetId}`, { timeout: 10000 });
    await wait(350);

    const result = await page.evaluate((id) => {
      const target = document.getElementById(id);
      const navbar = document.querySelector('.landing-nav');
      const active = document.querySelector('.nav-links > a.active');

      return {
        pathname: window.location.pathname,
        hash: window.location.hash,
        activeHref: active?.getAttribute('href') || null,
        targetTop: target?.getBoundingClientRect().top ?? null,
        navBottom: navbar?.getBoundingClientRect().bottom ?? null,
      };
    }, targetId);

    await page.close();

    assertAudit(
      result.pathname === expectedPath,
      `Cross-page nav ended at "${result.pathname}" instead of "${expectedPath}"`,
    );
    assertAudit(result.hash === '', `Cross-page nav kept hash "${result.hash}" on "${href}"`);
    assertAudit(
      result.activeHref === href,
      `Cross-page nav active href mismatch on "${href}": "${result.activeHref}"`,
    );
    assertAudit(
      isSettledUnderNavbar(result.targetTop, result.navBottom),
      `Cross-page nav to "${href}" did not settle under the navbar (targetTop=${result.targetTop}, navBottom=${result.navBottom})`,
    );

    results.push({ fromPath, href, targetId, ...result });
  }

  return {
    name: 'nav-cross-page',
    baseUrl: DEFAULT_BASE_URL,
    results,
  };
};

const auditDirectLandingRoutes = async (browser) => {
  const results = [];

  for (const [href, targetId, expectedPath, expectedActiveHref] of DIRECT_LANDING_ROUTE_CASES) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
    await gotoPortalPage(page, href, `#${targetId}`);
    await wait(350);

    const result = await page.evaluate((id) => {
      const target = document.getElementById(id);
      const navbar = document.querySelector('.landing-nav');
      const active = document.querySelector('.nav-links > a.active');

      return {
        pathname: window.location.pathname,
        hash: window.location.hash,
        activeHref: active?.getAttribute('href') || null,
        targetTop: target?.getBoundingClientRect().top ?? null,
        navBottom: navbar?.getBoundingClientRect().bottom ?? null,
      };
    }, targetId);

    await page.close();

    assertAudit(
      result.pathname === expectedPath,
      `Direct landing route ended at "${result.pathname}" instead of "${expectedPath}"`,
    );
    assertAudit(result.hash === '', `Direct landing route "${href}" kept hash "${result.hash}"`);
    assertAudit(
      result.activeHref === expectedActiveHref,
      `Direct landing route active href mismatch on "${href}": "${result.activeHref}"`,
    );
    assertAudit(
      isSettledUnderNavbar(result.targetTop, result.navBottom),
      `Direct landing route "${href}" did not settle under the navbar (targetTop=${result.targetTop}, navBottom=${result.navBottom})`,
    );

    results.push({ href, targetId, ...result });
  }

  return {
    name: 'nav-direct-route',
    baseUrl: DEFAULT_BASE_URL,
    results,
  };
};

const auditLandingNavSections = async (browser) => {
  const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await gotoPortalPage(page, '/', '.nav-links > a[href="/jalur"]');

  const hrefs = await page
    .locator('.nav-links > a[href]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href')));

  LANDING_SECTION_LINKS.forEach(([href]) => {
    assertAudit(hrefs.includes(href), `Landing nav is missing section link "${href}"`);
  });

  const clickResults = [];

  for (const [href, id] of LANDING_SECTION_LINKS) {
    await page.locator(`.nav-links > a[href="${href}"]`).click();
    await wait(700);

    const result = await page.evaluate(
      ({ expectedId }) => {
        const navbar = document.querySelector('.landing-nav');
        const target = document.getElementById(expectedId);
        const active = document.querySelector('.nav-links > a.active');

        return {
          pathname: window.location.pathname,
          hash: window.location.hash,
          activeHref: active?.getAttribute('href') || null,
          targetTop: target?.getBoundingClientRect().top ?? null,
          navBottom: navbar?.getBoundingClientRect().bottom ?? null,
        };
      },
      { expectedId: id },
    );

    assertAudit(
      result.pathname === href,
      `Landing nav click ended at "${result.pathname}" instead of "${href}"`,
    );
    assertAudit(result.hash === '', `Landing nav click kept hash "${result.hash}" on "${href}"`);
    assertAudit(
      result.activeHref === href,
      `Landing active nav link mismatch after click on "${href}": "${result.activeHref}"`,
    );
    assertAudit(
      isSettledUnderNavbar(result.targetTop, result.navBottom),
      `Landing section "${id}" did not settle under the navbar (targetTop=${result.targetTop}, navBottom=${result.navBottom})`,
    );

    clickResults.push({ href, ...result });
  }

  await gotoPortalPage(page, '/', '[data-hero-cta="updates"]');
  await page.locator('[data-hero-cta="updates"]').click();
  await wait(700);

  const deepLinkResult = await page.evaluate(() => {
    const active = document.querySelector('.nav-links > a.active');
    const target = document.getElementById('spotlightSection');
    const navbar = document.querySelector('.landing-nav');

    return {
      pathname: window.location.pathname,
      hash: window.location.hash,
      activeHref: active?.getAttribute('href') || null,
      targetTop: target?.getBoundingClientRect().top ?? null,
      navBottom: navbar?.getBoundingClientRect().bottom ?? null,
    };
  });

  await page.close();

  assertAudit(
    deepLinkResult.pathname === '/update',
    `Landing update CTA ended at "${deepLinkResult.pathname}" instead of "/update"`,
  );
  assertAudit(deepLinkResult.hash === '', `Landing update CTA kept hash "${deepLinkResult.hash}"`);
  assertAudit(
    deepLinkResult.activeHref === '/sorotan',
    `Landing update CTA active href mismatch: "${deepLinkResult.activeHref}"`,
  );
  assertAudit(
    isSettledUnderNavbar(deepLinkResult.targetTop, deepLinkResult.navBottom),
    `Landing update CTA did not settle under the navbar (targetTop=${deepLinkResult.targetTop}, navBottom=${deepLinkResult.navBottom})`,
  );

  return {
    name: 'nav-sections',
    baseUrl: DEFAULT_BASE_URL,
    clickResults,
    deepLinkResult,
  };
};

const auditHeroTitles = async (browser) => {
  const desktopPage = await browser.newPage({ viewport: { width: 1280, height: 900 } });
  await gotoPortalPage(desktopPage, '/', '.hero-title');
  const desktopSlide1 = await getHeroTitleMetrics(desktopPage);
  await desktopPage.locator('[data-hero-direction="1"]').click();
  await wait(250);
  const desktopSlide2 = await getHeroTitleMetrics(desktopPage);
  await desktopPage.close();

  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await gotoPortalPage(mobilePage, '/', '.hero-title');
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
    await gotoPortalPage(page, path, '.page-title');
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
    await gotoPortalPage(page, path, '[data-shared-footer]');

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

  if (PRESET === 'nav-sections') {
    return [await auditLandingNavSections(browser)];
  }

  if (PRESET === 'nav-cross-page') {
    return [await auditCrossPageNavSections(browser)];
  }

  if (PRESET === 'nav-direct-route') {
    return [await auditDirectLandingRoutes(browser)];
  }

  if (PRESET === 'nav-source') {
    return [await auditSharedNavSource()];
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
      await auditSharedNavSource(),
      await auditCrossPageNavSections(browser),
      await auditLandingNavSections(browser),
      await auditHeroTitles(browser),
      await auditInfoPageTitles(browser),
      await auditFooter(browser),
    ];
  }

  throw new Error(
    `Unknown preset "${PRESET}". Use one of: full, nav-home, nav-source, nav-cross-page, nav-direct-route, nav-sections, hero-title, info-title, footer.`,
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
