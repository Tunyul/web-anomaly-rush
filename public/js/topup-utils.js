function isLocalDevelopmentHost(hostname) {
  const normalizedHost = String(hostname || '')
    .trim()
    .toLowerCase();

  if (!normalizedHost) {
    return false;
  }

  return (
    ['localhost', '127.0.0.1', '::1'].includes(normalizedHost) ||
    normalizedHost.endsWith('.localhost') ||
    normalizedHost.endsWith('.test')
  );
}

function getPaymentLabel(method) {
  const labels = {
    card: t('topup.payment.card', 'Card'),
    apple_pay: t('topup.payment.apple_pay', 'Apple Pay'),
    google_pay: t('topup.payment.google_pay', 'Google Pay'),
    bank_transfer: t('topup.payment.bank_transfer', 'Bank Transfer'),
  };

  return labels[method] || String(method || '-');
}

function isEnglishUi() {
  return document.documentElement.lang?.startsWith('en');
}

function getProductDescriptor(product) {
  const descriptors = {
    diamond_100: {
      lane: t('topup.catalog.diamond_100.lane', 'Paket dasar'),
      body: t(
        'topup.catalog.diamond_100.body',
        'Top-up singkat untuk isi cepat ke akun yang sudah terverifikasi.',
      ),
      tier: 'starter',
    },
    diamond_550: {
      lane: t('topup.catalog.diamond_550.lane', 'Paket utama'),
      body: t(
        'topup.catalog.diamond_550.body',
        'Paket live dengan bonus aktif untuk top-up yang lebih besar.',
      ),
      tier: 'core',
    },
    portal_pass: {
      lane: t('topup.catalog.portal_pass.lane', 'Langganan'),
      body: t('topup.catalog.portal_pass.body', 'Produk berikutnya. Belum masuk checkout live.'),
      tier: 'power',
    },
    rift_vip: {
      lane: t('topup.catalog.rift_vip.lane', 'Premium'),
      body: t('topup.catalog.rift_vip.body', 'Produk berikutnya. Belum masuk checkout live.'),
      tier: 'vault',
    },
    clean_run: {
      lane: t('topup.catalog.clean_run.lane', 'Utilitas'),
      body: t('topup.catalog.clean_run.body', 'Produk berikutnya. Belum masuk checkout live.'),
      tier: 'core',
    },
    bundle_starter: {
      lane: t('topup.catalog.bundle_starter.lane', 'Bundle'),
      body: t('topup.catalog.bundle_starter.body', 'Produk berikutnya. Belum masuk checkout live.'),
      tier: 'power',
    },
  };

  return (
    descriptors[product.id] || {
      lane: t('topup.catalog.default.lane', 'Produk resmi'),
      body: t('topup.catalog.default.body', 'Produk resmi untuk akun Anomaly Rush Anda.'),
      tier: 'default',
    }
  );
}

function getProductGrantSummary(product) {
  const grant = product?.grant;

  if (!grant) {
    return '';
  }

  if (grant.type === 'currency') {
    return isEnglishUi()
      ? `Live now: ${formatNumber(grant.live_total_amount || 0)} Diamonds`
      : `Masuk sekarang: ${formatNumber(grant.live_total_amount || 0)} Diamond`;
  }

  if (grant.type === 'bundle') {
    return isEnglishUi()
      ? `Live now: bundle + ${formatNumber(grant.live_total_amount || 0)} Diamonds`
      : `Masuk sekarang: bundle + ${formatNumber(grant.live_total_amount || 0)} Diamond`;
  }

  if (grant.type === 'subscription') {
    return isEnglishUi()
      ? 'Live now: subscription entitlement'
      : 'Masuk sekarang: entitlement subscription';
  }

  if (grant.type === 'utility') {
    return isEnglishUi()
      ? 'Live now: permanent utility unlock'
      : 'Masuk sekarang: unlock utility permanen';
  }

  return '';
}

function getProductPolicySummary(product) {
  const bonusPolicy = product?.bonus_policy;

  if (!bonusPolicy) {
    return '';
  }

  const liveBonus = Number(bonusPolicy.live_bonus || 0);
  const firstPurchaseBonus = Number(bonusPolicy.first_purchase_bonus || 0);

  if (bonusPolicy.publication_state === 'published_not_active') {
    if (liveBonus > 0) {
      return isEnglishUi()
        ? `Active bonus +${liveBonus} Diamonds. First purchase bonus is not active yet.`
        : `Bonus aktif +${liveBonus} Diamond. Bonus pembelian pertama belum aktif.`;
    }

    return isEnglishUi()
      ? 'First purchase bonus is announced but not active yet.'
      : 'Bonus pembelian pertama sudah diumumkan, tetapi belum aktif.';
  }

  if (bonusPolicy.publication_state === 'live_standard_bonus' && liveBonus > 0) {
    return isEnglishUi()
      ? `Active bonus +${liveBonus} Diamonds.`
      : `Bonus aktif +${liveBonus} Diamond.`;
  }

  if (firstPurchaseBonus > 0) {
    return isEnglishUi()
      ? 'First purchase bonus is announced but not active yet.'
      : 'Bonus pembelian pertama sudah diumumkan, tetapi belum aktif.';
  }

  return isEnglishUi() ? 'No extra bonus right now.' : 'Tidak ada bonus tambahan saat ini.';
}

function setFeedback(type, message) {
  const feedback = document.getElementById('pageFeedback');
  feedback.textContent = message;
  feedback.className = `status-banner status-${type}`;
}

function clearFeedback() {
  document.getElementById('pageFeedback').className = 'status-banner hidden';
}

function getUidStatusText(status) {
  if (!status?.linked) {
    return t('uid.not_linked', 'Belum tertaut');
  }

  if (status.verified) {
    return t('uid.verified', 'Terverifikasi');
  }

  return t('uid.pending', 'Menunggu verifikasi');
}
