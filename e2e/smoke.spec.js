const { test, expect } = require('@playwright/test');

test.describe('public smoke flows', () => {
  test('landing page loads hero content', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/Anomaly Rush/i);
    await expect(page.locator('.hero-title')).toContainText('ANOMALY');
    await expect(page.locator('[data-hero-cta="topup"]')).toBeVisible();
  });

  test('login page loads auth form', async ({ page }) => {
    await page.goto('/login.html');

    await expect(page.locator('#loginForm')).toBeVisible();
    await expect(page.locator('h1[data-i18n="login.title"]')).toContainText(/Anomaly Rush/i);
  });

  test('top-up page loads product catalog', async ({ page }) => {
    await page.goto('/topup.html');

    await expect(page.locator('#productsGrid .item-card').first()).toBeVisible();
    await expect(page.locator('#btnPay')).toBeVisible();
  });

  test('dashboard keeps auth gate and redirects to login', async ({ page }) => {
    await page.goto('/dashboard.html');

    await expect(page).toHaveURL(/login\.html\?redirect=dashboard\.html/);
    await expect(page.locator('#loginForm')).toBeVisible();
  });
});
