(function () {
  const language = document.documentElement.lang?.startsWith('en') ? 'en' : 'id';

  const t = (idContent, enContent) => {
    return language === 'en' ? enContent : idContent;
  };

  const getFooterMarkup = () => {
    return `
      <div class="container">
        <div class="site-footer-minimal">
          <a href="/" class="site-footer-brand" aria-label="Anomaly Rush home">
            <span class="site-footer-brand-mark">
              <img src="assets/icon_apk.png" alt="Anomaly Rush" />
            </span>
            <span class="site-footer-brand-copy">
              <strong>ANOMALY RUSH</strong>
            </span>
          </a>
          
          <div class="footer-nav-links-compact">
            <a href="/topup">${t('Top Up', 'Top Up')}</a>
            <a href="/help">${t('Bantuan', 'Help')}</a>
            <a href="/terms">${t('Syarat', 'Terms')}</a>
            <a href="/privacy">${t('Privasi', 'Privacy')}</a>
          </div>

          <div class="site-footer-bottom-compact">
            <p>© 2026 Wonder World Host Ltd.</p>
          </div>
        </div>
      </div>
    `;
  };

  const mountFooter = (container) => {
    if (!container) return;
    container.innerHTML = getFooterMarkup();
  };

  if (typeof window !== 'undefined') {
    window.renderSharedFooter = mountFooter;

    document.addEventListener('DOMContentLoaded', () => {
      const footerElement = document.querySelector('[data-shared-footer]');
      if (footerElement && !window.renderLanding) {
        mountFooter(footerElement);
      }
    });
  }
})();
