const { test, expect } = require('@playwright/test');
const crypto = require('node:crypto');
const {
  INFO_PAGE_CONTRACT,
  INFO_PAGE_COUNT_CONTRACT,
  INFO_PAGE_LAYOUT_VERSION,
} = require('../test/support/info-page-contract');

async function createTestUser(request) {
  for (let attempt = 0; attempt < 3; attempt += 1) {
    const nonce = crypto.randomUUID().replace(/-/g, '');
    const user = {
      email: `e2e_${nonce}@example.com`,
      username: `e2e_${nonce}`,
      password: 'Tayo123',
    };

    const response = await request.post('/api/v1/auth/register', {
      data: user,
    });

    if (response.ok()) {
      return user;
    }

    if (attempt === 2) {
      const failureBody = await response.text();
      throw new Error(`createTestUser failed with ${response.status()}: ${failureBody}`);
    }

    await new Promise((resolve) => setTimeout(resolve, 160 * (attempt + 1)));
  }

  throw new Error('createTestUser failed unexpectedly');
}

test.describe('public smoke flows', () => {
  test('landing page loads hero content', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Anomaly Rush/i);
    await expect(page.locator('.hero-title')).toContainText('ANOMALY');
    await expect(page.locator('[data-hero-cta="topup"]')).toBeVisible();
    await expect(page.locator('.nav-links > a[href="/update"]')).toBeVisible();
    await expect(page.locator('[data-vue-portal-upgrade] [data-command-deck]')).toBeVisible();
    await expect(page.locator('[data-vue-portal-upgrade]')).toContainText('1.6.0-beta.3');
  });

  test('landing command deck switches between store, account, and help lanes', async ({ page }) => {
    await page.goto('/');

    const commandDeck = page.locator('[data-vue-portal-upgrade] [data-command-deck]');

    await expect(commandDeck).toBeVisible();
    await page.locator('[data-deck-tab="account"]').click();
    await expect(page.locator('[data-deck-panel]')).toContainText(/dashboard|riwayat/i);

    await page.locator('[data-deck-tab="help"]').click();
    await expect(page.locator('[data-deck-panel]')).toContainText(/help|FAQ|quick nav/i);
  });

  test('landing hero carousel auto-rotates and responds to controls', async ({ page }) => {
    await page.goto('/');

    const activeMedia = page.locator('.hero-media.is-active');
    const nextArrow = page.locator('.hero-arrow[data-hero-direction="1"]');
    const firstDot = page.locator('.hero-dot[data-hero-index="0"]');
    const secondDot = page.locator('.hero-dot[data-hero-index="1"]');

    await expect(activeMedia).toHaveCount(1);
    await expect(firstDot).toHaveAttribute('aria-selected', 'true');

    await page.waitForTimeout(6500);

    await expect(secondDot).toHaveAttribute('aria-selected', 'true');

    await nextArrow.click();

    await expect(page.locator('.hero-dot.is-active')).toHaveCount(1);
    await expect(secondDot).not.toHaveAttribute('aria-selected', 'true');
  });

  test('login page loads auth form', async ({ page }) => {
    await page.goto('/login');

    await expect(page.locator('#loginForm')).toBeVisible();
    await expect(page.locator('h1[data-i18n="login.title"]')).toContainText(/Anomaly Rush/i);
  });

  test('top-up page loads product catalog', async ({ page }) => {
    await page.goto('/topup');

    await expect(page.locator('#productsGrid .item-card').first()).toBeVisible();
    await expect(page.locator('#btnPay')).toBeVisible();
  });

  test('help page renders compact guidance blocks', async ({ page }) => {
    await page.goto('/help');

    await expect(page.locator('.info-pill')).toHaveCount(3);
    await expect(page.locator('[data-info-quick-nav] .info-quick-nav-link')).toHaveCount(5);
    await expect(page.locator('[data-info-action-grid] .info-action-link')).toHaveCount(3);
    await expect(page.locator('.info-card--flow .info-bullet-list li')).toHaveCount(4);
    await expect(page.locator('.info-card--support h2')).toContainText(/support/i);
    await expect(page.locator('[data-info-faq] .info-faq-item')).toHaveCount(3);
    await expect(page.locator('.status-banner.status-warning')).toContainText('order ID');
  });

  test('info pages keep the locked layout contract across help and legal surfaces', async ({
    page,
  }) => {
    for (const contract of Object.values(INFO_PAGE_CONTRACT)) {
      await page.goto(contract.path);

      await expect(page.locator('body')).toHaveAttribute(
        'data-info-layout-version',
        INFO_PAGE_LAYOUT_VERSION,
      );
      await expect(page.locator('body')).toHaveAttribute('data-info-page', contract.key);
      await expect(page.locator('.status-banner.status-warning')).toBeVisible();
      await expect(page.locator('.page-title')).toBeVisible();
      await expect(page.locator('.page-kicker')).toBeVisible();
      await expect(page.locator('.info-pill')).toHaveCount(INFO_PAGE_COUNT_CONTRACT.heroPills);
      await expect(page.locator('.info-status-item')).toHaveCount(
        INFO_PAGE_COUNT_CONTRACT.statusItems,
      );
      await expect(page.locator('[data-info-action-grid] .info-action-link')).toHaveCount(
        INFO_PAGE_COUNT_CONTRACT.actionLinks,
      );
      await expect(page.locator('.info-content .info-card')).toHaveCount(
        INFO_PAGE_COUNT_CONTRACT.mainCards,
      );
      await expect(page.locator('.info-sidebar .info-side-card')).toHaveCount(
        INFO_PAGE_COUNT_CONTRACT.sidebarCards,
      );

      const quickNavLinks = page.locator('[data-info-quick-nav] .info-quick-nav-link');
      await expect(quickNavLinks).toHaveCount(INFO_PAGE_COUNT_CONTRACT.quickNavLinks);

      const quickNavTargets = await quickNavLinks.evaluateAll((nodes) =>
        nodes.map((node) => node.getAttribute('href')),
      );
      expect(quickNavTargets).toEqual(contract.quickNavTargets);

      for (const sectionId of contract.sectionIds) {
        await expect(page.locator(`#${sectionId}`)).toHaveCount(1);
      }

      await expect(page.locator('[data-info-decision-matrix]')).toBeVisible();
      await expect(page.locator('[data-info-faq]')).toBeVisible();

      const relatedLinks = await page
        .locator('.info-sidebar .info-link-list a')
        .evaluateAll((nodes) => nodes.map((node) => node.getAttribute('href')));
      expect(relatedLinks).toEqual(contract.relatedLinks);

      const matrixRows = await page.locator('[data-info-decision-matrix] .info-matrix-row').count();
      const faqItems = await page.locator('[data-info-faq] .info-faq-item').count();

      expect(matrixRows).toBeGreaterThan(1);
      expect(faqItems).toBeGreaterThan(0);
    }
  });

  test('dashboard keeps auth gate and redirects to login', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL(/\/login\?redirect=(?:\/dashboard|%2Fdashboard)/);
    await expect(page.locator('#loginForm')).toBeVisible();
  });

  test('legacy html page routes redirect to clean URLs', async ({ page }) => {
    await page.goto('/login.html');

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#loginForm')).toBeVisible();
  });

  test('api docs page renders swagger ui', async ({ page }) => {
    await page.goto('/api-docs');

    await expect(page.locator('.swagger-ui').first()).toBeVisible();
    await expect(page.locator('body')).toContainText('Web Anomaly Rush API');
  });

  test('login navbar buttons navigate to expected pages', async ({ page }) => {
    await page.goto('/login');

    await page.locator('.nav-links > a[href="/topup"]').click();
    await expect(page).toHaveURL(/\/topup$/);

    await page.goto('/login');
    await page.locator('.nav-links > a[href="/"]').click();
    await expect(page).toHaveURL(/\/$/);
  });

  test('feature and update nav links keep the correct active state after cross-page navigation', async ({
    page,
  }) => {
    await page.goto('/login');
    await page.locator('.nav-links > a[href="/update"]').click();

    const homeLink = page.locator('.nav-links > a[href="/"]');
    const updateLink = page.locator('.nav-links > a[href="/update"]');

    await expect(page).toHaveURL(/\/update$/);
    await expect(homeLink).not.toHaveClass(/active/);
    await expect(updateLink).toHaveClass(/active/);

    await homeLink.click();
    await expect(page).toHaveURL(/\/$/);
    await expect(homeLink).toHaveClass(/active/);
    await expect(updateLink).not.toHaveClass(/active/);
  });

  test('shared portal navbar keeps feature link on dashboard after login', async ({
    page,
    request,
  }) => {
    const user = await createTestUser(request);

    await page.goto('/login');
    await page.locator('#identifier').fill(user.email);
    await page.locator('#password').fill(user.password);
    await page.locator('#loginForm button[type="submit"]').click();

    await expect(page.locator('#errorMsgText')).toHaveText('', { timeout: 1000 });
    await expect(page).toHaveURL(/\/dashboard$/);

    const primaryNav = page.locator('nav[aria-label="Primary"]');
    await expect(primaryNav).toBeVisible();
    await expect(primaryNav.locator('.nav-links > a[href="/"]')).toBeVisible();
    await expect(primaryNav.locator('.nav-links > a[href="/update"]')).toBeVisible();
    await expect(primaryNav.locator('.nav-links > a[href="/topup"]')).toBeVisible();
    await expect(primaryNav.locator('a[href="/dashboard"]')).toContainText(/dashboard/i);
  });
});

test.describe('auth browser flows', () => {
  test.describe.configure({ mode: 'serial' });

  test('login accepts email and redirects to dashboard', async ({ page, request }) => {
    const user = await createTestUser(request);

    await page.goto('/login');
    await page.locator('#identifier').fill(user.email);
    await page.locator('#password').fill(user.password);
    await page.locator('#loginForm button[type="submit"]').click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.locator('#logoutButton')).toBeVisible();
    await expect(page.locator('#welcomeName')).toContainText(user.username);
  });

  test('session restore keeps the dashboard active after a full page reload', async ({
    page,
    request,
  }) => {
    const user = await createTestUser(request);

    await page.goto('/login');
    await page.locator('#identifier').fill(user.email);
    await page.locator('#password').fill(user.password);
    await page.locator('#loginForm button[type="submit"]').click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.locator('#welcomeName')).toContainText(user.username);

    await page.reload();

    await expect(page).toHaveURL(/\/dashboard$/);
    await expect(page.locator('#logoutButton')).toBeVisible();
    await expect(page.locator('#welcomeName')).toContainText(user.username);
  });

  test('logout clears local auth state and returns to login', async ({ page, request }) => {
    const user = await createTestUser(request);

    await page.goto('/login');
    await page.locator('#identifier').fill(user.email);
    await page.locator('#password').fill(user.password);
    await page.locator('#loginForm button[type="submit"]').click();

    await expect(page).toHaveURL(/\/dashboard$/);
    await page.locator('#logoutButton').click();

    await expect(page).toHaveURL(/\/login\?redirect=(?:\/dashboard|%2Fdashboard)/);
    await expect(page.locator('#loginForm')).toBeVisible();

    const authState = await page.evaluate(() => ({
      session: localStorage.getItem('auth_session_v1'),
    }));

    expect(authState.session).toBeNull();
  });
});

test.describe('mobile landing navigation', () => {
  test.use({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });

  test('hamburger button opens landing nav menu on mobile', async ({ page }) => {
    await page.goto('/');

    const mobileButton = page.locator('.mobile-menu-btn');
    const navLinks = page.locator('.nav-links');

    await expect(mobileButton).toBeVisible();
    await mobileButton.click();

    await expect(mobileButton).toHaveAttribute('aria-expanded', 'true');
    await expect(navLinks).toHaveClass(/active/);
  });

  test('login mobile language button opens dropdown without stretching layout', async ({
    page,
  }) => {
    await page.goto('/login');

    const mobileButton = page.locator('.mobile-menu-btn');
    const navLinks = page.locator('.nav-links');
    const langButton = page.locator('.lang-btn');
    const langDropdown = page.locator('.lang-dropdown');

    await mobileButton.click();

    await expect(navLinks).toHaveClass(/active/);
    await expect(langDropdown).not.toBeVisible();

    const buttonBox = await langButton.boundingBox();
    await langButton.click();

    await expect(langDropdown).toBeVisible();

    const dropdownBox = await langDropdown.boundingBox();
    expect(buttonBox).not.toBeNull();
    expect(dropdownBox).not.toBeNull();
    expect(buttonBox.height).toBeLessThan(80);
    expect(dropdownBox.width).toBeGreaterThan(200);
  });
});
