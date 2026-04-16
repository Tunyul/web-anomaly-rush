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
          
          <div class="footer-social-row">
            <a href="#" class="footer-social-link" aria-label="Discord"><i class="fa-brands fa-discord"></i></a>
            <a href="#" class="footer-social-link" aria-label="Twitter"><i class="fa-brands fa-twitter"></i></a>
            <a href="#" class="footer-social-link" aria-label="Instagram"><i class="fa-brands fa-instagram"></i></a>
            <a href="#" class="footer-social-link" aria-label="YouTube"><i class="fa-brands fa-youtube"></i></a>
          </div>
        </div>

        <div class="footer-nav-links">
          <a href="/topup">${t('Top Up', 'Top Up')}</a>
          <a href="/orders">${t('Pesanan', 'Orders')}</a>
          <a href="/help">${t('Bantuan', 'Help')}</a>
          <a href="/terms">${t('Syarat & Ketentuan', 'Terms')}</a>
          <a href="/privacy">${t('Privasi', 'Privacy')}</a>
        </div>

        <div class="footer-payment-badge">
          <span class="payment-label">${t('Pembayaran aman oleh:', 'Secure payments by:')}</span>
          <div class="payment-providers">
            <img src="assets/icons/payment-visa.svg" alt="Visa" class="payment-icon" />
            <img src="assets/icons/payment-mastercard.svg" alt="Mastercard" class="payment-icon" />
            <img src="assets/icons/payment-paypal.svg" alt="PayPal" class="payment-icon" />
            <span class="payment-provider airwallex">
              <i class="fa-solid fa-shield-halved"></i>
              <span>Airwallex</span>
            </span>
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
