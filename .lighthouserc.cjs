const { chromium } = require('@playwright/test');

const lighthousePort = process.env.LHCI_PORT || '3000';
const lighthouseBaseUrl = `http://127.0.0.1:${lighthousePort}`;
const useExistingServer =
  process.env.LHCI_USE_EXISTING_SERVER === '1' || process.env.NODE_ENV === 'development';
const deviceType = process.env.LHCI_DEVICE || 'desktop';

const urls = [`${lighthouseBaseUrl}/`, `${lighthouseBaseUrl}/login`, `${lighthouseBaseUrl}/topup`];

const isDesktop = deviceType === 'desktop';

const collectConfig = {
  url: urls,
  numberOfRuns: 1,
  settings: {
    chromePath: chromium.executablePath(),
    chromeFlags: '--headless=new --no-sandbox --disable-dev-shm-usage',
    preset: isDesktop ? 'desktop' : 'perf',
    emulatedFormFactor: deviceType,
    throttling: isDesktop
      ? { rttMs: 0, throughputKbps: 0, cpuSlowdownMultiplier: 1 }
      : { rttMs: 150, throughputKbps: 1638.4, cpuSlowdownMultiplier: 4 },
    screenEmulation: isDesktop
      ? { width: 1350, height: 940, deviceScaleFactor: 1, mobile: false }
      : { width: 412, height: 823, deviceScaleFactor: 1.75, mobile: true },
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
      outputDir: `.lighthouseci-${deviceType}`,
      reportFilenamePattern: '%%PATHNAME%%-%%DATETIME%%-report.%%EXTENSION%%',
    },
  },
};
