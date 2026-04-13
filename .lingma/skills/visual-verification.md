# Universal Visual Verification Skill

## Purpose

Automated verification for ANY UI component (navbar, forms, buttons, sections, modals, etc).
Reusable across all frontend work.

## Quick Start

After implementing ANY UI change:

```bash
# Run universal verification
npm run test:e2e -- e2e/navbar.spec.js

# Run with UI mode for visual debugging
npm run test:e2e -- --ui e2e/navbar.spec.js

# Run specific verification type
npm run test:e2e -- e2e/navbar.spec.js --grep "component renders"
```

## Test Coverage (Universal)

### 1. **Component Existence**

- Element renders and is visible
- Required children present
- No broken references

### 2. **Responsive Behavior**

- Mobile viewport (390x844)
- Tablet viewport (768x1024)
- Desktop viewport (1920x1080)
- Viewport-specific features

### 3. **Interaction & State**

- Buttons clickable/enabled
- Links have href
- Inputs focusable
- Toggles work

### 4. **CSS & Styling**

- Position (sticky, fixed, relative)
- Z-index stacking
- Display visibility
- Opacity and transform
- Box-shadow and borders

### 5. **Scroll Behavior**

- Component stays visible after scroll
- Fixed/sticky elements work
- Content doesn't overlap

### 6. **Accessibility**

- ARIA labels present
- Roles defined
- Alt text for images
- Keyboard navigable

### 7. **Content Validation**

- Text content exists
- Labels readable
- No empty elements
- Correct typography

## How to Use for Any Component

### Example: Verify New Button

```javascript
// Update selector in test file
const component = page.locator('.your-new-button');
await expect(component).toBeVisible();
```

### Example: Verify New Form

```javascript
// Check form elements exist
const form = page.locator('#your-form');
const inputs = form.locator('input');
expect(await inputs.count()).toBeGreaterThan(0);
```

### Example: Verify New Section

```javascript
// Check section visibility and content
const section = page.locator('#your-section');
await expect(section).toBeVisible();
const hasText = await section.textContent();
expect(hasText.length).toBeGreaterThan(0);
```

## Customization

To verify specific component:

1. Open `e2e/navbar.spec.js`
2. Replace `.portal-nav` selector with your component selector
3. Run tests

## Report & Debugging

- **Results**: `playwright-report/index.html`
- **Screenshots**: `test-results/`
- **Video recording**: Add `video: 'on'` to playwright.config.js

## AI Agent Workflow

1. Implement UI component (HTML/CSS/JS/Vue)
2. Run: `npm run test:e2e -- e2e/navbar.spec.js`
3. Check report for pass/fail
4. Fix any failures
5. Re-run until all pass

## CI Integration

Tests run automatically on:

- Every commit
- Pull requests
- Deployments

Prevents broken UI from reaching production.
