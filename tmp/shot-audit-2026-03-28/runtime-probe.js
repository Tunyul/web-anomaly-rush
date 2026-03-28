const { chromium } = require('playwright');

(async () => {
  const pages = [
    '/',
    '/update',
    '/topup',
    '/login',
    '/dashboard',
    '/help',
    '/support',
    '/terms',
    '/privacy',
    '/refund',
  ];
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const results = [];

  for (const pagePath of pages) {
    const page = await context.newPage();
    const consoleMessages = [];
    const pageErrors = [];
    const requestFails = [];

    page.on('console', (msg) => {
      if (consoleMessages.length < 10) {
        consoleMessages.push({ type: msg.type(), text: msg.text() });
      }
    });
    page.on('pageerror', (err) => {
      if (pageErrors.length < 10) {
        pageErrors.push(err.message);
      }
    });
    page.on('requestfailed', (req) => {
      if (requestFails.length < 10) {
        requestFails.push({
          url: req.url(),
          error: req.failure() ? req.failure().errorText : 'unknown',
        });
      }
    });

    const response = await page
      .goto('http://127.0.0.1:3000' + pagePath, {
        waitUntil: 'networkidle',
        timeout: 30000,
      })
      .catch(async () => {
        return page.goto('http://127.0.0.1:3000' + pagePath, {
          waitUntil: 'domcontentloaded',
          timeout: 30000,
        });
      });

    await page.waitForTimeout(300);

    const info = await page.evaluate(() => ({
      href: location.href,
      pathname: location.pathname,
      title: document.title,
      h1: document.querySelector('h1') ? document.querySelector('h1').textContent.trim() : '',
      hasMain: Boolean(document.querySelector('main, .page-shell, .landing-shell, .topup-layout')),
    }));

    results.push({
      page: pagePath,
      status: response ? response.status() : null,
      info,
      pageErrors,
      requestFails,
      consoleMessages,
    });

    await page.close();
  }

  await context.close();
  await browser.close();
  console.log(JSON.stringify(results, null, 2));
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
