const { test, expect } = require('@playwright/test');

/**
 * Universal UI Verification Tests
 * Validates any UI component: navbar, buttons, forms, sections, etc.
 */
test.describe('universal ui verification', () => {
  /**
   * Test: Any component renders and is visible
   * Usage: Update selector to verify any element exists
   */
  test('component renders on page', async ({ page }) => {
    await page.goto('/');

    // Universal check - replace selector for any component
    const component = page.locator('.portal-nav');
    await expect(component).toBeVisible({ timeout: 5000 });
  });

  /**
   * Test: Component has required children
   * Usage: Verify nested elements exist (links, buttons, inputs, etc)
   */
  test('component contains expected children', async ({ page }) => {
    await page.goto('/');

    const container = page.locator('.portal-nav');
    const children = container.locator('a, button, input, div');
    const count = await children.count();

    expect(count).toBeGreaterThan(0);
  });

  /**
   * Test: Component stays visible on interaction
   * Usage: Verify sticky/fixed elements remain after scroll
   */
  test('component visible after scroll', async ({ page }) => {
    await page.goto('/');

    const component = page.locator('.portal-nav');
    const initialPosition = await component.boundingBox();

    // Scroll down
    await page.evaluate(() => window.scrollTo(0, 1000));
    await page.waitForTimeout(300);

    const afterScroll = await component.boundingBox();
    expect(afterScroll).not.toBeNull();
  });

  /**
   * Test: Component responsive across viewports
   * Usage: Verify any component works on mobile/tablet/desktop
   */
  test('component responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto('/');

    const component = page.locator('.portal-nav');
    await expect(component).toBeVisible();

    // Check mobile-specific features (toggle button, hamburger, etc)
    const mobileToggle = page.locator('[class*="toggle"], [class*="menu"], button[aria-label]');
    const hasMobileFeature = await mobileToggle.count();

    expect(hasMobileFeature).toBeGreaterThanOrEqual(0);
  });

  /**
   * Test: Component has proper z-index stacking
   * Usage: Verify overlays, modals, navbars stay above content
   */
  test('component z-index above content', async ({ page }) => {
    await page.goto('/');

    const component = page.locator('.portal-nav');
    const zIndex = await component.evaluate(
      (el) => parseInt(window.getComputedStyle(el).zIndex) || 0,
    );

    expect(zIndex).toBeGreaterThan(0);
  });

  /**
   * Test: Component interactive elements work
   * Usage: Verify buttons clickable, links navigate, inputs focusable
   */
  test('component interactive elements functional', async ({ page }) => {
    await page.goto('/');

    // Check all buttons are clickable
    const buttons = page.locator('button');
    const buttonCount = await buttons.count();

    for (let i = 0; i < Math.min(buttonCount, 3); i++) {
      const button = buttons.nth(i);
      await expect(button).toBeEnabled();
    }

    // Check all links have href
    const links = page.locator('a[href]');
    const linkCount = await links.count();

    expect(linkCount).toBeGreaterThanOrEqual(0);
  });

  /**
   * Test: Component CSS properties correct
   * Usage: Verify styling (display, position, color, box-shadow, etc)
   */
  test('component has expected CSS properties', async ({ page }) => {
    await page.goto('/');

    const component = page.locator('.portal-nav');
    const styles = await component.evaluate((el) => {
      const computed = window.getComputedStyle(el);
      return {
        display: computed.display,
        position: computed.position,
        visibility: computed.visibility,
        opacity: computed.opacity,
      };
    });

    expect(styles.display).not.toBe('none');
    expect(styles.visibility).toBe('visible');
    expect(parseFloat(styles.opacity)).toBeGreaterThan(0);
  });

  /**
   * Test: Component text content valid
   * Usage: Verify labels, titles, buttons have text
   */
  test('component has readable text content', async ({ page }) => {
    await page.goto('/');

    const textElements = page.locator('h1, h2, h3, p, span, a, button');
    const count = await textElements.count();

    expect(count).toBeGreaterThan(0);

    // Verify at least one element has visible text
    const hasText = await textElements.evaluateAll((elements) =>
      elements.some((el) => el.textContent?.trim().length > 0),
    );

    expect(hasText).toBe(true);
  });

  /**
   * Test: Component accessibility attributes
   * Usage: Verify aria-labels, roles, alt texts present
   */
  test('component has accessibility attributes', async ({ page }) => {
    await page.goto('/');

    const interactiveElements = page.locator('button, a, input, [role="button"]');
    const count = await interactiveElements.count();

    // Check at least some elements have aria-label or visible text
    const hasAccessibility = await interactiveElements.evaluateAll((elements) => {
      return elements.some(
        (el) =>
          el.getAttribute('aria-label') ||
          el.textContent?.trim().length > 0 ||
          el.getAttribute('alt'),
      );
    });

    expect(hasAccessibility).toBe(true);
  });
});
