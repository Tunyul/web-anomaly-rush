const { chromium } = require('playwright');

const BASE_URL = process.env.BROWSER_AUDIT_BASE_URL || 'http://localhost:3000';
const PAGE_PATH = process.argv[2] || '/';

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const resources = [];

  // Listen to all requests
  page.on('request', (request) => {
    resources.push({
      url: request.url(),
      type: request.resourceType(),
      startTime: Date.now(),
      status: 'pending',
    });
  });

  page.on('response', async (response) => {
    const url = response.url();
    const resource = resources.find((r) => r.url === url && r.status === 'pending');
    if (resource) {
      resource.status = response.status();
      resource.size = (await response.body()).length;
      resource.endTime = Date.now();
      resource.duration = resource.endTime - resource.startTime;
    }
  });

  console.log(`\n📊 Loading sequence for: ${BASE_URL}${PAGE_PATH}\n`);
  console.log('='.repeat(100));

  await page.goto(`${BASE_URL}${PAGE_PATH}`, { waitUntil: 'networkidle' });

  console.log(`\n✅ Page loaded. Total resources: ${resources.length}\n`);
  console.log('='.repeat(100));
  console.log(
    `\n${'No'.padEnd(4)} ${'Type'.padEnd(10)} ${'Size'.padEnd(12)} ${'Duration'.padEnd(10)} Status   URL`,
  );
  console.log('-'.repeat(100));

  resources.forEach((r, i) => {
    const filename = r.url.split('/').pop().split('?')[0] || r.url;
    const sizeKB = (r.size / 1024).toFixed(2);
    const duration = r.duration ? `${r.duration}ms` : '-';

    console.log(
      `${(i + 1).toString().padEnd(4)} ${r.type.padEnd(10)} ${sizeKB.padStart(8)} KB ${duration.padEnd(10)} ${r.status.toString().padEnd(8)} ${filename}`,
    );
  });

  console.log('\n' + '='.repeat(100));

  // Summary by type
  const byType = {};
  resources.forEach((r) => {
    if (!byType[r.type]) {
      byType[r.type] = { count: 0, totalSize: 0 };
    }
    byType[r.type].count++;
    byType[r.type].totalSize += r.size || 0;
  });

  console.log('\n📦 Summary by type:\n');
  console.log(`${'Type'.padEnd(12)} ${'Count'.padEnd(8)} ${'Total Size'.padEnd(12)}`);
  console.log('-'.repeat(40));
  Object.entries(byType).forEach(([type, data]) => {
    console.log(
      `${type.padEnd(12)} ${data.count.toString().padEnd(8)} ${(data.totalSize / 1024).toFixed(2).padStart(8)} KB`,
    );
  });

  const totalSize = resources.reduce((sum, r) => sum + (r.size || 0), 0);
  console.log(`\n💾 Total page size: ${(totalSize / 1024).toFixed(2)} KB`);

  await browser.close();
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
