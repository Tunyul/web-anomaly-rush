const { test, expect } = require('@playwright/test');

test.describe('public smoke flows', () => {
  test('landing page loads hero content', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Anomaly Rush/i);
    await expect(page.locator('.hero-title')).toContainText('ANOMALY');
    await expect(page.locator('[data-hero-cta="topup"]')).toBeVisible();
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

  test('dashboard keeps auth gate and redirects to login', async ({ page }) => {
    await page.goto('/dashboard');

    await expect(page).toHaveURL(/\/login\?redirect=\/dashboard/);
    await expect(page.locator('#loginForm')).toBeVisible();
  });

  test('legacy html page routes redirect to clean URLs', async ({ page }) => {
    await page.goto('/login.html');

    await expect(page).toHaveURL(/\/login$/);
    await expect(page.locator('#loginForm')).toBeVisible();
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
});
