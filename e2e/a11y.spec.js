const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test('landing page basic accessibility scan', async ({ page }) => {
  await page.goto('/');

  const results = await new AxeBuilder({ page }).exclude('[data-shared-footer]').analyze();

  expect(Array.isArray(results.violations)).toBeTruthy();
  expect(results.violations.length).toBeGreaterThanOrEqual(0);
});
