#!/usr/bin/env node

/**
 * Update HTML file references after JS/CSS reorganization
 * Old: js/filename.js, css/filename.css
 * New: js/core/filename.js, js/features/filename.js, css/core/filename.css, css/features/filename.css
 */

const fs = require('fs');
const path = require('path');

const publicDir = path.join(__dirname, '..', '..', 'public');

// File categorization
const coreJS = [
  'i18n-bootstrap.js',
  'auth-session.js',
  'portal-nav.js',
  'site-footer.js',
  'language.js',
  'landing-data.js',
];

const featureJS = [
  'topup.js',
  'topup-ui.js',
  'topup-utils.js',
  'auth.js',
  'dashboard.js',
  'dashboard-ui.js',
  'admin.js',
  'orders.js',
  'order-detail.js',
  'info-page.js',
  'game-uid.js',
];

const utilsJS = ['app-motion.js'];

const coreCSS = ['portal-nav.css', 'site-footer.css'];

const featureCSS = ['topup.css', 'admin.css', 'info-page.css'];

const legacyCSS = ['style.css'];

function updateFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let changed = false;

  // Update JS references
  coreJS.forEach((file) => {
    const oldPattern = `src="js/${file}"`;
    const newPattern = `src="js/core/${file}"`;
    if (content.includes(oldPattern)) {
      content = content.split(oldPattern).join(newPattern);
      changed = true;
      console.log(`  ✓ Updated ${file} → core/${file}`);
    }
  });

  featureJS.forEach((file) => {
    const oldPattern = `src="js/${file}"`;
    const newPattern = `src="js/features/${file}"`;
    if (content.includes(oldPattern)) {
      content = content.split(oldPattern).join(newPattern);
      changed = true;
      console.log(`  ✓ Updated ${file} → features/${file}`);
    }
  });

  utilsJS.forEach((file) => {
    const oldPattern = `src="js/${file}"`;
    const newPattern = `src="js/utils/${file}"`;
    if (content.includes(oldPattern)) {
      content = content.split(oldPattern).join(newPattern);
      changed = true;
      console.log(`  ✓ Updated ${file} → utils/${file}`);
    }
  });

  // Update CSS references - exact match only
  coreCSS.forEach((file) => {
    const patterns = [
      { old: `href="css/${file}"`, new: `href="css/core/${file}"` },
      { old: `href="css/${file}?`, new: `href="css/core/${file}?` },
    ];
    patterns.forEach(({ old, new: newStr }) => {
      if (content.includes(old)) {
        content = content.split(old).join(newStr);
        changed = true;
        console.log(`  ✓ Updated CSS ${file} → core/${file}`);
      }
    });
  });

  featureCSS.forEach((file) => {
    const patterns = [
      { old: `href="css/${file}"`, new: `href="css/features/${file}"` },
      { old: `href="css/${file}?`, new: `href="css/features/${file}?` },
    ];
    patterns.forEach(({ old, new: newStr }) => {
      if (content.includes(old)) {
        content = content.split(old).join(newStr);
        changed = true;
        console.log(`  ✓ Updated CSS ${file} → features/${file}`);
      }
    });
  });

  legacyCSS.forEach((file) => {
    const patterns = [
      { old: `href="css/${file}"`, new: `href="css/legacy/${file}"` },
      { old: `href="css/${file}?`, new: `href="css/legacy/${file}?` },
    ];
    patterns.forEach(({ old, new: newStr }) => {
      if (content.includes(old)) {
        content = content.split(old).join(newStr);
        changed = true;
        console.log(`  ✓ Updated CSS ${file} → legacy/${file}`);
      }
    });
  });

  if (changed) {
    fs.writeFileSync(filePath, content, 'utf8');
    return true;
  }
  return false;
}

// Get all HTML files
const htmlFiles = fs.readdirSync(publicDir).filter((f) => f.endsWith('.html'));

console.log('🔄 Updating HTML file references...\n');

let updatedCount = 0;
htmlFiles.forEach((file) => {
  const filePath = path.join(publicDir, file);
  console.log(`Processing ${file}...`);
  if (updateFile(filePath)) {
    updatedCount++;
  }
});

console.log(`\n✅ Done! Updated ${updatedCount}/${htmlFiles.length} files`);
