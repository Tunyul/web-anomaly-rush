const { chromium } = require('@playwright/test');

const lighthousePort = process.env.LHCI_PORT || '3200';
const lighthouseBaseUrl = `http://127.0.0.1:${lighthousePort}`;
const useExistingServer = process.env.LHCI_USE_EXISTING_SERVER === '1';

const collectConfig = {
  url: [`${lighthouseBaseUrl}/`, `${lighthouseBaseUrl}/login`, `${lighthouseBaseUrl}/topup`],
  numberOfRuns: 1,
  settings: {
    chromePath: chromium.executablePath(),
    chromeFlags: '--headless=new --no-sandbox --disable-dev-shm-usage',
    preset: 'desktop',
  },
};

if (!useExistingServer) {
  collectConfig.startServerCommand = `node scripts/ci-start-server.js ${lighthousePort}`;
  collectConfig.startServerReadyPattern = `Server running in .* mode on port ${lighthousePort}`;
}

module.exports = {
  ci: {
    collect: collectConfig,
    assert: {
      budgetsFile: './config/lighthouse-budget.json',
      assertions: {
        'categories:performance': ['warn', { minScore: 0.7 }],
        'categories:accessibility': ['error', { minScore: 0.9 }],
        'categories:best-practices': ['warn', { minScore: 0.85 }],
        'categories:seo': ['error', { minScore: 0.9 }],
      },
    },
    upload: {
      target: 'filesystem',
      outputDir: '.lighthouseci',
      reportFilenamePattern: '%%PATHNAME%%-%%DATETIME%%-report.%%EXTENSION%%',
    },
  },
};
