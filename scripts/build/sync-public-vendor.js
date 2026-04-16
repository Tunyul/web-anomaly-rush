#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const projectRoot = path.resolve(__dirname, '..');

const vendorAssets = [
  {
    from: 'node_modules/lenis/dist/lenis.css',
    to: 'public/vendor/lenis/lenis.css',
  },
  {
    from: 'node_modules/lenis/dist/lenis.min.js',
    to: 'public/vendor/lenis/lenis.min.js',
  },
  {
    from: 'node_modules/lenis/dist/lenis.min.js.map',
    to: 'public/vendor/lenis/lenis.min.js.map',
  },
  {
    from: 'node_modules/@fortawesome/fontawesome-free/css/all.min.css',
    to: 'public/vendor/fontawesome/css/all.min.css',
  },
  {
    from: 'node_modules/@fortawesome/fontawesome-free/webfonts/fa-brands-400.woff2',
    to: 'public/vendor/fontawesome/webfonts/fa-brands-400.woff2',
  },
  {
    from: 'node_modules/@fortawesome/fontawesome-free/webfonts/fa-regular-400.woff2',
    to: 'public/vendor/fontawesome/webfonts/fa-regular-400.woff2',
  },
  {
    from: 'node_modules/@fortawesome/fontawesome-free/webfonts/fa-solid-900.woff2',
    to: 'public/vendor/fontawesome/webfonts/fa-solid-900.woff2',
  },
  {
    from: 'node_modules/@fortawesome/fontawesome-free/webfonts/fa-v4compatibility.woff2',
    to: 'public/vendor/fontawesome/webfonts/fa-v4compatibility.woff2',
  },
  {
    from: 'node_modules/i18next/dist/umd/i18next.min.js',
    to: 'public/vendor/i18next/i18next.min.js',
  },
  {
    from: 'node_modules/i18next-http-backend/i18nextHttpBackend.min.js',
    to: 'public/vendor/i18next/i18nextHttpBackend.min.js',
  },
  {
    from: 'node_modules/i18next-browser-languagedetector/dist/umd/i18nextBrowserLanguageDetector.min.js',
    to: 'public/vendor/i18next/i18nextBrowserLanguageDetector.min.js',
  },
];

const syncAsset = ({ from, to }) => {
  const sourcePath = path.join(projectRoot, from);
  const targetPath = path.join(projectRoot, to);

  if (!fs.existsSync(sourcePath)) {
    throw new Error(`Missing vendor asset: ${from}`);
  }

  fs.mkdirSync(path.dirname(targetPath), { recursive: true });
  fs.copyFileSync(sourcePath, targetPath);
};

try {
  vendorAssets.forEach(syncAsset);
  console.log(`Synced ${vendorAssets.length} vendor assets.`);
} catch (error) {
  console.error(error.message);
  process.exit(1);
}
