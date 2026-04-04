const INFO_PAGE_LAYOUT_VERSION = '2026-04-info-v1';

const INFO_PAGE_COUNT_CONTRACT = {
  heroPills: 3,
  quickNavLinks: 5,
  actionLinks: 3,
  mainCards: 5,
  sidebarCards: 3,
  statusItems: 2,
};

const INFO_PAGE_CONTRACT = {
  help: {
    key: 'help',
    path: '/help',
    title: 'Pusat Bantuan',
    heroSnippet: 'Ikuti urutan ini: masuk akun, verifikasi UID, buat order, lalu cek dashboard.',
    sectionHeading: 'Kapan Anda perlu menghubungi kami?',
    quickNavTargets: ['#main-flow', '#escalation', '#evidence', '#decision-matrix', '#faq'],
    sectionIds: ['main-flow', 'escalation', 'evidence', 'decision-matrix', 'faq'],
    relatedLinks: ['/support', '/terms', '/privacy', '/refund'],
  },
  support: {
    key: 'support',
    path: '/support',
    title: 'Bantuan Transaksi',
    heroSnippet: 'Gunakan halaman ini untuk masalah order, pembayaran, grant, atau akses akun.',
    sectionHeading: 'Hal yang tidak dapat kami tangani',
    quickNavTargets: ['#handled-cases', '#out-of-scope', '#evidence', '#decision-matrix', '#faq'],
    sectionIds: ['handled-cases', 'out-of-scope', 'evidence', 'decision-matrix', 'faq'],
    relatedLinks: ['/help', '/terms', '/privacy', '/refund'],
  },
  terms: {
    key: 'terms',
    path: '/terms',
    title: 'Ketentuan Layanan',
    heroSnippet: 'Aturan singkat untuk akun, UID, checkout, dan bantuan.',
    sectionHeading: 'Payment, grant, dan review',
    quickNavTargets: [
      '#service-scope',
      '#user-obligations',
      '#order-review',
      '#decision-matrix',
      '#faq',
    ],
    sectionIds: ['service-scope', 'user-obligations', 'order-review', 'decision-matrix', 'faq'],
    relatedLinks: ['/privacy', '/refund', '/help', '/support'],
  },
  privacy: {
    key: 'privacy',
    path: '/privacy',
    title: 'Kebijakan Privasi',
    heroSnippet: 'Kami menyimpan data yang diperlukan untuk login, order, dan audit transaksi.',
    sectionHeading: 'Tujuan penggunaan data',
    quickNavTargets: [
      '#collected-data',
      '#data-usage',
      '#retention-control',
      '#decision-matrix',
      '#faq',
    ],
    sectionIds: ['collected-data', 'data-usage', 'retention-control', 'decision-matrix', 'faq'],
    relatedLinks: ['/terms', '/refund', '/help', '/support'],
  },
  refund: {
    key: 'refund',
    path: '/refund',
    title: 'Kebijakan Refund',
    heroSnippet: 'Refund tidak otomatis. Klaim diputuskan dari bukti dan hasil review.',
    sectionHeading: 'Bukti untuk proses review',
    quickNavTargets: [
      '#review-principles',
      '#reviewable-cases',
      '#claim-evidence',
      '#decision-matrix',
      '#faq',
    ],
    sectionIds: [
      'review-principles',
      'reviewable-cases',
      'claim-evidence',
      'decision-matrix',
      'faq',
    ],
    relatedLinks: ['/terms', '/privacy', '/help', '/support'],
  },
};

const escapeRegExp = (value) => String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const countMatches = (body, pattern) => {
  const matches = body.match(pattern);
  return matches ? matches.length : 0;
};

const assertOrderedTokens = (assert, body, tokens, pageKey) => {
  let previousIndex = -1;

  tokens.forEach((token) => {
    const currentIndex = body.indexOf(token);

    assert.notEqual(
      currentIndex,
      -1,
      `Expected token "${token}" to exist in info-page contract for ${pageKey}`,
    );
    assert.ok(
      currentIndex > previousIndex,
      `Expected token "${token}" to keep order in info-page contract for ${pageKey}`,
    );

    previousIndex = currentIndex;
  });
};

const assertInfoPageHtmlContract = (assert, body, contract) => {
  assert.match(
    body,
    new RegExp(`data-info-layout-version="${escapeRegExp(INFO_PAGE_LAYOUT_VERSION)}"`),
  );
  assert.match(body, new RegExp(`data-info-page="${escapeRegExp(contract.key)}"`));
  assert.match(body, /class="page-header info-hero"/);
  assert.match(body, /class="status-banner status-warning"/);
  assert.match(body, /class="info-layout/);
  assert.match(body, /data-info-quick-nav/);
  assert.match(body, /data-info-action-grid/);
  assert.match(body, /data-info-decision-matrix/);
  assert.match(body, /data-info-faq/);
  assert.match(body, /class="info-sidebar"/);

  assert.equal(
    countMatches(body, /class="info-pill"/g),
    INFO_PAGE_COUNT_CONTRACT.heroPills,
    `Expected ${INFO_PAGE_COUNT_CONTRACT.heroPills} hero pills on ${contract.path}`,
  );
  assert.equal(
    countMatches(body, /class="info-quick-nav-link"/g),
    INFO_PAGE_COUNT_CONTRACT.quickNavLinks,
    `Expected ${INFO_PAGE_COUNT_CONTRACT.quickNavLinks} quick nav links on ${contract.path}`,
  );
  assert.equal(
    countMatches(body, /class="info-action-link(?: [^"]*)?"/g),
    INFO_PAGE_COUNT_CONTRACT.actionLinks,
    `Expected ${INFO_PAGE_COUNT_CONTRACT.actionLinks} action links on ${contract.path}`,
  );
  assert.equal(
    countMatches(body, /class="panel-dark info-card(?: [^"]*)?"/g),
    INFO_PAGE_COUNT_CONTRACT.mainCards,
    `Expected ${INFO_PAGE_COUNT_CONTRACT.mainCards} main cards on ${contract.path}`,
  );
  assert.equal(
    countMatches(body, /class="panel-dark info-side-card"/g),
    INFO_PAGE_COUNT_CONTRACT.sidebarCards,
    `Expected ${INFO_PAGE_COUNT_CONTRACT.sidebarCards} sidebar cards on ${contract.path}`,
  );
  assert.equal(
    countMatches(body, /class="info-status-item"/g),
    INFO_PAGE_COUNT_CONTRACT.statusItems,
    `Expected ${INFO_PAGE_COUNT_CONTRACT.statusItems} status items on ${contract.path}`,
  );

  contract.quickNavTargets.forEach((target) => {
    assert.match(body, new RegExp(`href="${escapeRegExp(target)}"`));
  });

  contract.relatedLinks.forEach((href) => {
    assert.match(body, new RegExp(`href="${escapeRegExp(href)}"`));
  });

  assertOrderedTokens(
    assert,
    body,
    [
      'data-info-quick-nav',
      'data-info-action-grid',
      ...contract.sectionIds.map((sectionId) => `id="${sectionId}"`),
      'class="info-sidebar"',
    ],
    contract.key,
  );
};

module.exports = {
  INFO_PAGE_LAYOUT_VERSION,
  INFO_PAGE_COUNT_CONTRACT,
  INFO_PAGE_CONTRACT,
  assertInfoPageHtmlContract,
};
