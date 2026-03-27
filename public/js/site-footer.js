(function () {
  const localize = (value) => {
    if (typeof value === 'string') {
      return value;
    }

    const language = (
      typeof i18next !== 'undefined' && i18next.language
        ? i18next.language
        : document.documentElement.lang || 'en'
    )
      .split('-')[0]
      .toLowerCase();

    return value?.[language] || value?.en || value?.id || '';
  };

  const resolveFooterHref = (href) => {
    if (!href) {
      return '/';
    }

    if (href === '#signalSection') {
      return '/jalur';
    }

    if (href === '#anomalySection') {
      return '/anomali';
    }

    if (href === '#featureSection' || href === '#spotlightSection') {
      return '/sorotan';
    }

    if (href === '#updateSection') {
      return '/update';
    }

    return href;
  };

  const renderSharedFooter = (target) => {
    const footer = target || document.querySelector('[data-shared-footer]');
    const footerData = window.landingData?.footer;

    if (!footer || !footerData) {
      return;
    }

    footer.innerHTML = `
      <div class="container site-footer-shell">
        <div class="site-footer-main">
          <a href="/" class="site-footer-brand" aria-label="Anomaly Rush home">
            <span class="site-footer-brand-mark">
              <img src="assets/logo.svg" alt="Anomaly Rush" />
            </span>
            <span class="site-footer-brand-copy">
              <strong>ANOMALY RUSH</strong>
              <span>${localize(footerData.tagline)}</span>
            </span>
          </a>
          <p class="site-footer-summary">${localize(footerData.summary || footerData.tagline)}</p>
          <div class="site-footer-capabilities" aria-label="Portal capabilities">
            ${footerData.capabilities
              .map(
                (item) => `
                  <span class="site-footer-capability">${localize(item)}</span>
                `,
              )
              .join('')}
          </div>
        </div>
        <div class="site-footer-nav">
          <section class="site-footer-group" aria-label="${localize(footerData.quickLabel)}">
            <span class="site-footer-label">${localize(footerData.quickLabel)}</span>
            <div class="site-footer-links">
              ${footerData.quickLinks
                .map(
                  (link) => `
                    <a href="${resolveFooterHref(link.href)}">${localize(link.label)}</a>
                  `,
                )
                .join('')}
            </div>
          </section>
          <section class="site-footer-group" aria-label="${localize(footerData.policyLabel)}">
            <span class="site-footer-label">${localize(footerData.policyLabel)}</span>
            <div class="site-footer-links">
              ${footerData.policyLinks
                .map(
                  (link) => `
                    <a href="${resolveFooterHref(link.href)}">${localize(link.label)}</a>
                  `,
                )
                .join('')}
            </div>
          </section>
        </div>
        <div class="site-footer-strip">
          <section class="site-footer-inline-group" aria-label="${localize(footerData.socialLabel)}">
            <span class="site-footer-inline-label">${localize(footerData.socialLabel)}</span>
            <div class="site-footer-social-links">
              ${footerData.socialLinks
                .map(
                  (link) => `
                    <a href="${link.href}" class="site-footer-social-link" data-social-platform="${link.key || ''}" target="_blank" rel="noopener noreferrer" aria-label="${localize(link.label)}" title="${localize(link.label)}">
                      <i class="${link.icon}" aria-hidden="true"></i>
                    </a>
                  `,
                )
                .join('')}
            </div>
          </section>
          <section class="site-footer-inline-group" aria-label="${localize(footerData.paymentLabel)}">
            <span class="site-footer-inline-label">${localize(footerData.paymentLabel)}</span>
            <div class="site-footer-payment-list">
              ${footerData.paymentMethods
                .map(
                  (method) => `
                    <span class="site-footer-payment-item" aria-label="${localize(method.label)}">
                      <i class="${method.icon}" aria-hidden="true"></i>
                      <span>${localize(method.label)}</span>
                    </span>
                  `,
                )
                .join('')}
            </div>
          </section>
        </div>
        <div class="site-footer-meta">
          <p class="site-footer-copyright">${localize(footerData.copyright)}</p>
        </div>
      </div>
    `;
  };

  window.renderSharedFooter = renderSharedFooter;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-shared-footer]').forEach((footer) => {
      renderSharedFooter(footer);
    });
  });

  document.addEventListener('app:language-changed', () => {
    document.querySelectorAll('[data-shared-footer]').forEach((footer) => {
      renderSharedFooter(footer);
    });
  });
})();
