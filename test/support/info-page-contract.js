const INFO_PAGE_CONTRACT = {
  help: {
    path: '/help',
    layoutVersion: '2026-04-info-v1',
    quickNavTargets: ['#main-flow', '#escalation', '#evidence', '#decision-matrix', '#faq'],
    sectionIds: ['main-flow', 'escalation', 'evidence', 'decision-matrix', 'faq'],
    relatedLinks: ['/support', '/terms', '/privacy', '/refund'],
    matrixRows: 4,
    faqItems: 5,
  },
  terms: {
    path: '/terms',
    layoutVersion: '2026-04-info-v1',
    quickNavTargets: [
      '#service-scope',
      '#user-obligations',
      '#order-review',
      '#decision-matrix',
      '#faq',
    ],
    sectionIds: ['service-scope', 'user-obligations', 'order-review', 'decision-matrix', 'faq'],
    relatedLinks: ['/privacy', '/refund', '/help', '/support'],
    matrixRows: 3,
    faqItems: 4,
  },
  privacy: {
    path: '/privacy',
    layoutVersion: '2026-04-info-v1',
    quickNavTargets: [
      '#collected-data',
      '#data-usage',
      '#retention-control',
      '#decision-matrix',
      '#faq',
    ],
    sectionIds: ['collected-data', 'data-usage', 'retention-control', 'decision-matrix', 'faq'],
    relatedLinks: ['/terms', '/refund', '/help', '/support'],
    matrixRows: 3,
    faqItems: 4,
  },
};

const INFO_PAGE_COUNT_CONTRACT = {
  heroPills: 3,
  statusItems: 2,
  actionLinks: 3,
  mainCards: 5,
  sidebarCards: 3,
  quickNavLinks: 5,
};

const INFO_PAGE_LAYOUT_VERSION = '2026-04-info-v1';

module.exports = {
  INFO_PAGE_CONTRACT,
  INFO_PAGE_COUNT_CONTRACT,
  INFO_PAGE_LAYOUT_VERSION,
};
