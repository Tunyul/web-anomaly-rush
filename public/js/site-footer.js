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

  const renderSharedFooter = (target) => {
    const footer = target || document.querySelector('[data-shared-footer]');
    const footerData = window.landingData?.footer;

    if (!footer || !footerData) {
      return;
    }

    footer.innerHTML = `
      <div class="container footer-shell">
        <section class="footer-social">
          <span class="footer-section-label">${localize(footerData.socialLabel)}</span>
          <div class="footer-social-links">
            ${footerData.socialLinks
              .map(
                (link) => `
                  <a href="${link.href}" class="footer-social-link" target="_blank" rel="noopener noreferrer" aria-label="${localize(link.label)}">
                    <i class="${link.icon}"></i>
                    <span>${localize(link.label)}</span>
                  </a>
                `,
              )
              .join('')}
          </div>
        </section>
        <div class="footer-brand">
          <img src="assets/logo.svg" alt="Anomaly Rush" />
          <div>
            <strong>ANOMALY RUSH</strong>
            <p>${localize(footerData.tagline)}</p>
          </div>
        </div>
        <section class="footer-link-cluster">
          <div class="footer-link-stack">
            <div class="footer-link-group">
              <span class="footer-section-label">${localize(footerData.quickLabel)}</span>
              <div class="footer-links">
                ${footerData.quickLinks
                  .map(
                    (link) => `
                      <a href="${link.href}">${localize(link.label)}</a>
                    `,
                  )
                  .join('')}
              </div>
            </div>
            <div class="footer-link-group">
              <span class="footer-section-label">${localize(footerData.policyLabel)}</span>
              <div class="footer-links">
                ${footerData.policyLinks
                  .map(
                    (link) => `
                      <a href="${link.href}">${localize(link.label)}</a>
                    `,
                  )
                  .join('')}
              </div>
            </div>
          </div>
        </section>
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
