(function () {
  const language = document.documentElement.lang?.startsWith('en') ? 'en' : 'id';

  const t = (idContent, enContent) => {
    return language === 'en' ? enContent : idContent;
  };

  const getFooterMarkup = () => {
    return `
      <div class="site-footer-minimal">
        <div class="site-footer-top-row">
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
            <a href="/support">${t('Dukungan', 'Support')}</a>
            <a href="/terms">${t('Syarat', 'Terms')}</a>
            <a href="/privacy">${t('Privasi', 'Privacy')}</a>
            <a href="/refund">${t('Refund', 'Refund')}</a>
          </div>
        </div>
        
        <div class="site-footer-bottom-row">
          <span>© 2026 Wonder World Host Ltd.</span>
          <span>v1.7.0-beta.1</span>
        </div>
      </div>
    `;
  };

  const mountFooter = (container, autoActivate = true) => {
    if (!container) return;
    container.innerHTML = getFooterMarkup();
    if (autoActivate) {
      container.classList.add('footer-active');
    }
  };

  if (typeof window !== 'undefined') {
    window.renderSharedFooter = mountFooter;

    document.addEventListener('DOMContentLoaded', () => {
      const footerElement = document.querySelector('[data-shared-footer]');
      if (footerElement && !window.renderLanding) {
        // Check if page has snap-container (home) or help-page-scrollable
        const isSnapPage = document.querySelector('.snap-container') !== null;
        const isHelpPage = document.querySelector('.help-page-scrollable') !== null;
        const isBlogPage = document.querySelector('.blog-page-scrollable') !== null;

        // Always mount footer content, but only auto-activate for non-scroll-controlled pages
        mountFooter(footerElement, false);

        // Auto-activate only for pages without custom scroll controller
        const shouldAutoActivate = !isSnapPage && !isHelpPage && !isBlogPage;
        if (shouldAutoActivate) {
          footerElement.classList.add('footer-active');
        }
      }
    });
  }
})();
