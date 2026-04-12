(function () {
  const language = document.documentElement.lang?.startsWith('en') ? 'en' : 'id';

  const t = (idContent, enContent) => {
    return language === 'en' ? enContent : idContent;
  };

  const getFooterMarkup = () => {
    return `
      <div class="container">
        <div class="site-footer-grid">
          <div class="footer-col-brand">
            <a href="/" class="site-footer-brand" aria-label="Anomaly Rush home">
              <span class="site-footer-brand-mark">
                <img src="assets/icon_apk.png" alt="Anomaly Rush" />
              </span>
              <span class="site-footer-brand-copy">
                <strong>ANOMALY RUSH</strong>
              </span>
            </a>
            <p style="font-size: 0.95rem; line-height: 1.6; margin-top: 16px;">
              ${t('Dunia Anomaly Rush. Jelajahi, bertahan, dan kumpulkan resource tertinggi.', 'The Anomaly Rush world. Explore, survive, and collect the highest resources.')}
            </p>
            <div class="footer-social-row">
              <a href="#" class="footer-social-link" aria-label="Discord"><i class="fa-brands fa-discord"></i></a>
              <a href="#" class="footer-social-link" aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>
              <a href="#" class="footer-social-link" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
              <a href="#" class="footer-social-link" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
            </div>
          </div>

          <div class="footer-nav-col">
            <h4>${t('Eksplorasi', 'Explore')}</h4>
            <ul class="footer-nav-list">
              <li><a href="/">${t('Home', 'Home')}</a></li>
              <li><a href="/update">${t('Update', 'Updates')}</a></li>
              <li><a href="/topup">${t('Store Resmi', 'Official Store')}</a></li>
              <li><a href="/orders">${t('Cek Order', 'Check Order')}</a></li>
            </ul>
          </div>

          <div class="footer-nav-col">
            <h4>${t('Bantuan & Legal', 'Help & Legal')}</h4>
            <ul class="footer-nav-list">
              <li><a href="/help">${t('Pusat Bantuan', 'Help Center')}</a></li>
              <li><a href="/support">${t('Kontak Support', 'Contact Support')}</a></li>
              <li><a href="/terms">${t('Syarat Layanan', 'Terms of Service')}</a></li>
              <li><a href="/privacy">${t('Kebijakan Privasi', 'Privacy Policy')}</a></li>
              <li><a href="/refund">${t('Kebijakan Refund', 'Refund Policy')}</a></li>
            </ul>
          </div>
        </div>

        <div class="site-footer-bottom">
          <p>© 2026 Wonder World Host Ltd. ${t('Seluruh hak cipta dilindungi.', 'All Rights Reserved.')}</p>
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
