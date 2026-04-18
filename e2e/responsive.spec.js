const { test, expect } = require('@playwright/test');

const VIEWPORTS = {
  desktop: { width: 1920, height: 1080 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 390, height: 844 },
};

test.describe('landing page responsive', () => {
  for (const [device, viewport] of Object.entries(VIEWPORTS)) {
    test(`${device} viewport (${viewport.width}x${viewport.height})`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto('/');

      // Wait for i18n to complete
      await page.waitForFunction(
        () => !document.documentElement.classList.contains('i18n-pending'),
      );

      // Take screenshot for visual verification
      await page.screenshot({
        path: `screenshots/landing-${device}-${viewport.width}x${viewport.height}.png`,
        fullPage: true,
      });

      // Core elements must be visible
      await expect(page.locator('.landing-brand')).toBeVisible();
      await expect(page.locator('.store-badges')).toBeVisible();
      await expect(page.locator('.store-badge')).toHaveCount(2);

      // Navbar must be functional
      await expect(page.locator('.landing-nav')).toBeVisible();
      await expect(page.locator('.landing-brand')).toBeVisible();

      // Store badges must be loaded
      const badges = page.locator('.store-badge img');
      await expect(badges.first()).toBeVisible();
      await expect(badges.nth(1)).toBeVisible();

      // Verify no horizontal scroll
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasHorizontalScroll).toBe(false);

      // Verify body opacity is 1 (i18n completed)
      const bodyOpacity = await page.evaluate(() => {
        return getComputedStyle(document.body).opacity;
      });
      expect(bodyOpacity).toBe('1');
    });
  }
});
