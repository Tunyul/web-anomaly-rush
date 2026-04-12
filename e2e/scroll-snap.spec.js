const { test, expect } = require('@playwright/test');

test.describe('Scroll Snap Landing Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('http://localhost:3000');
  });

  test('should have scroll snap container', async ({ page }) => {
    const container = page.locator('.scroll-snap-container');
    await expect(container).toBeVisible();

    const snapType = await container.evaluate((el) => {
      return getComputedStyle(el).scrollSnapType;
    });
    expect(snapType).toContain('mandatory');
  });

  test('should have 3 visible sections', async ({ page }) => {
    const sections = page.locator('.snap-section:not([style*="display: none"])');
    await expect(sections).toHaveCount(3);
  });

  test('should hide scrollbar', async ({ page }) => {
    const html = page.locator('html');
    const scrollbarWidth = await html.evaluate((el) => {
      return getComputedStyle(el).scrollbarWidth;
    });
    expect(scrollbarWidth).toBe('none');

    const webkitScrollbar = await html.evaluate((el) => {
      const style = window.getComputedStyle(el, '::-webkit-scrollbar');
      return style.display;
    });
    expect(webkitScrollbar).toBe('none');
  });

  test('should have navigation dots', async ({ page }) => {
    const dots = page.locator('.nav-dot');
    await expect(dots).toHaveCount(3);

    const firstDot = dots.first();
    await expect(firstDot).toHaveClass(/active/);
  });

  test('should snap to next section on arrow down', async ({ page }) => {
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(500);

    const secondSection = page.locator('.snap-section').nth(1);
    const isInViewport = await secondSection.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    });
    expect(isInViewport).toBeTruthy();
  });

  test('should update active dot on scroll', async ({ page }) => {
    await page.keyboard.press('ArrowDown');
    await page.waitForTimeout(500);

    const dots = page.locator('.nav-dot');
    const secondDot = dots.nth(1);
    await expect(secondDot).toHaveClass(/active/);
  });

  test('should navigate to section on dot click', async ({ page }) => {
    const thirdDot = page.locator('.nav-dot').nth(2);
    await thirdDot.click();
    await page.waitForTimeout(500);

    const thirdSection = page.locator('.snap-section').nth(2);
    const isInViewport = await thirdSection.evaluate((el) => {
      const rect = el.getBoundingClientRect();
      return rect.top < window.innerHeight && rect.bottom > 0;
    });
    expect(isInViewport).toBeTruthy();
  });

  test('should have full-height sections', async ({ page }) => {
    const sections = page.locator('.snap-section:not([style*="display: none"])');
    const count = await sections.count();

    for (let i = 0; i < count; i++) {
      const section = sections.nth(i);
      const height = await section.evaluate((el) => {
        return el.offsetHeight;
      });

      const viewportHeight = await page.evaluate(() => window.innerHeight);
      expect(height).toBeGreaterThanOrEqual(viewportHeight * 0.95);
    }
  });

  test('should be responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });

    const sections = page.locator('.snap-section:not([style*="display: none"])');
    await expect(sections).toHaveCount(3);

    const container = page.locator('.scroll-snap-container');
    const snapType = await container.evaluate((el) => {
      return getComputedStyle(el).scrollSnapType;
    });
    expect(snapType).toContain('mandatory');
  });
});
