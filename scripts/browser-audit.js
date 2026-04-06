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
  ['/topup', '/update', 'updateSection', '/update'],
  ['/help', '/update', 'updateSection', '/update'],
];
const DIRECT_LANDING_ROUTE_CASES = [
  ['/jalur', 'signalSection', '/jalur', '/update'],
  ['/anomali', 'anomalySection', '/anomali', '/update'],
  ['/sorotan', 'spotlightSection', '/sorotan', '/update'],
  ['/update', 'updateSection', '/update', '/update'],
];
const INFO_PAGES = ['/help', '/support', '/terms', '/privacy', '/refund'];
const FOOTER_PAGES = ['/', '/topup', '/help'];
const LANDING_SECTION_LINKS = [['/update', 'updateSection']];
const MEDIUM_DESKTOP_VIEWPORT = { width: 1090, height: 786 };
const MEDIUM_LAYOUT_CASES = [
  ['/', '.hero-layout', '.hero-panel'],
  ['/help', '.info-hero', '.info-hero-status'],
  ['/support', '.info-hero', '.info-hero-status'],
  ['/terms', '.info-hero', '.info-hero-status'],
  ['/privacy', '.info-hero', '.info-hero-status'],
  ['/refund', '.info-hero', '.info-hero-status'],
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

    assertAudit(html.includes('href="/"'), `Static nav source is missing / on ${path}`);
    assertAudit(html.includes('/update'), `Static nav source is missing /update on ${path}`);
    assertAudit(html.includes('/topup'), `Static nav source is missing /topup on ${path}`);
    assertAudit(html.includes('/help'), `Static nav source is missing /help on ${path}`);

    results.push({
      path,
      hasHome: html.includes('href="/"'),
      hasUpdate: html.includes('/update'),
      hasTopup: html.includes('/topup'),
      hasHelp: html.includes('/help'),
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
  await gotoPortalPage(page, '/', '.nav-links > a[href="/update"]');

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

  await gotoPortalPage(page, '/', '[data-hero-cta="topup"]');
  await page.locator('[data-hero-cta="topup"]').click();
  await wait(700);

  const deepLinkResult = await page.evaluate(() => {
    const active = document.querySelector('.nav-links > a.active');
    const target = document.querySelector('main');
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
    deepLinkResult.pathname === '/topup',
    `Landing topup CTA ended at "${deepLinkResult.pathname}" instead of "/topup"`,
  );
  assertAudit(deepLinkResult.hash === '', `Landing topup CTA kept hash "${deepLinkResult.hash}"`);
  assertAudit(
    deepLinkResult.activeHref === '/topup',
    `Landing topup CTA active href mismatch: "${deepLinkResult.activeHref}"`,
  );
  assertAudit(
    deepLinkResult.targetTop !== null && deepLinkResult.navBottom !== null,
    `Landing topup CTA target metrics missing (targetTop=${deepLinkResult.targetTop}, navBottom=${deepLinkResult.navBottom})`,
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
  await gotoPortalPage(desktopPage, '/', '[data-hero-cta="topup"]');
  await wait(300);
  const desktopSlide1 = await getHeroTitleMetrics(desktopPage);
  await desktopPage.evaluate(() => {
    document
      .querySelector('[data-hero-dot="1"]')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });
  await wait(250);
  const desktopSlide2 = await getHeroTitleMetrics(desktopPage);
  await desktopPage.close();

  const mobilePage = await browser.newPage({ viewport: { width: 390, height: 844 } });
  await gotoPortalPage(mobilePage, '/', '[data-hero-cta="topup"]');
  await wait(300);
  const mobileSlide1 = await getHeroTitleMetrics(mobilePage);
  await mobilePage.evaluate(() => {
    document
      .querySelector('[data-hero-dot="1"]')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  });
  await wait(250);
  const mobileSlide2 = await getHeroTitleMetrics(mobilePage);
  await mobilePage.close();

  [desktopSlide1, desktopSlide2].forEach((entry) => {
    assertAudit(Boolean(entry.text), 'Hero title is empty on desktop');
    assertAudit(
      Number.parseFloat(entry.fontSize) >= 32,
      `Hero title font size is too small on desktop: "${entry.fontSize}"`,
    );
  });

  [mobileSlide1, mobileSlide2].forEach((entry) => {
    assertAudit(Boolean(entry.text), 'Hero title is empty on mobile');
    assertAudit(
      Number.parseFloat(entry.fontSize) >= 28,
      `Hero title font size is too small on mobile: "${entry.fontSize}"`,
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
      footerData.copyright ===
        '© 2026 Anomaly Rush. Official portal for top ups, account access, and order tracking.',
      `Footer copyright mismatch on ${path}: "${footerData.copyright}"`,
    );
    assertAudit(
      footerData.paymentItems.length >= 4,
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

const getGridColumnCount = (value) => {
  const normalized = String(value || '').trim();
  return normalized ? normalized.split(/\s+/).length : 0;
};

const auditMediumDesktop = async (browser) => {
  const layoutResults = [];

  for (const [path, layoutSelector, summarySelector] of MEDIUM_LAYOUT_CASES) {
    const page = await browser.newPage({ viewport: MEDIUM_DESKTOP_VIEWPORT });
    await gotoPortalPage(page, path, layoutSelector);

    const metrics = await page.evaluate(
      ({ layoutSelector: selector, summarySelector: summary }) => {
        const layout = document.querySelector(selector);
        const summaryNode = document.querySelector(summary);
        const autoplay = document.querySelector('.hero-autoplay-toggle');
        const style = layout ? getComputedStyle(layout) : null;

        return {
          columns: style?.gridTemplateColumns || '',
          summaryTop: summaryNode?.getBoundingClientRect().top ?? null,
          autoplayPresent: Boolean(autoplay),
        };
      },
      { layoutSelector, summarySelector },
    );

    await page.close();

    assertAudit(
      getGridColumnCount(metrics.columns) > 1,
      `Medium desktop layout collapsed too early on ${path}: "${metrics.columns}"`,
    );
    assertAudit(
      metrics.summaryTop !== null && metrics.summaryTop < MEDIUM_DESKTOP_VIEWPORT.height,
      `Medium desktop summary panel dropped below the first viewport on ${path}: top=${metrics.summaryTop}`,
    );

    if (path === '/') {
      assertAudit(!metrics.autoplayPresent, 'Landing autoplay toggle is still present');
    }

    layoutResults.push({ path, ...metrics });
  }

  const englishPage = await browser.newPage({ viewport: MEDIUM_DESKTOP_VIEWPORT });
  await gotoPortalPage(englishPage, '/topup?lng=en', '.page-title');

  const englishStore = await englishPage.evaluate(() => ({
    lang: document.documentElement.lang,
    title: document.title,
    h1: document.querySelector('.page-title')?.textContent?.trim() || '',
    headerChipCount: document.querySelectorAll('.header-chip').length,
    overviewCardCount: document.querySelectorAll('.store-overview-card').length,
    laneTagCount: document.querySelectorAll('.store-lane-tags span').length,
    laneTitle: document.querySelector('.store-lane-copy strong')?.textContent?.trim() || '',
  }));

  await englishPage.close();

  assertAudit(
    englishStore.lang === 'en',
    `Top-up EN locale did not activate correctly: lang="${englishStore.lang}"`,
  );
  assertAudit(
    englishStore.title === 'Official Top Up - Anomaly Rush',
    `Top-up EN title mismatch: "${englishStore.title}"`,
  );
  assertAudit(
    englishStore.h1 === 'Official Store',
    `Top-up EN heading mismatch: "${englishStore.h1}"`,
  );
  assertAudit(
    englishStore.headerChipCount === 0,
    `Top-up still renders redundant header chips: ${englishStore.headerChipCount}`,
  );
  assertAudit(
    englishStore.overviewCardCount === 0,
    `Top-up still renders redundant overview cards: ${englishStore.overviewCardCount}`,
  );
  assertAudit(
    englishStore.laneTagCount === 0,
    `Top-up still renders redundant lane tags: ${englishStore.laneTagCount}`,
  );
  assertAudit(
    englishStore.laneTitle === 'Active-pack checkout',
    `Top-up EN lane title mismatch: "${englishStore.laneTitle}"`,
  );

  return {
    name: 'medium-desktop',
    baseUrl: DEFAULT_BASE_URL,
    layoutResults,
    englishStore,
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

  if (PRESET === 'medium-desktop') {
    return [await auditMediumDesktop(browser)];
  }

  if (PRESET === 'full') {
    return [
      await auditNavHome(browser),
      await auditSharedNavSource(),
      await auditCrossPageNavSections(browser),
      await auditLandingNavSections(browser),
      await auditHeroTitles(browser),
      await auditInfoPageTitles(browser),
      await auditMediumDesktop(browser),
      await auditFooter(browser),
    ];
  }

  throw new Error(
    `Unknown preset "${PRESET}". Use one of: full, nav-home, nav-source, nav-cross-page, nav-direct-route, nav-sections, hero-title, info-title, medium-desktop, footer.`,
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
