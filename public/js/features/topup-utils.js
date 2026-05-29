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
    gems_small: {
      lane: 'Quick refill',
      body: t(
        'topup.catalog.gems_small.body',
        'Paket kecil untuk isi cepat. Gems instan ke akun terverifikasi.',
      ),
      tier: 'starter',
    },
    gems_standard: {
      lane: 'Most chosen',
      body: t(
        'topup.catalog.gems_standard.body',
        'Paket standar. Aman untuk repeat purchase dan event reguler.',
      ),
      tier: 'core',
    },
    gems_big: {
      lane: 'Event ready',
      body: t(
        'topup.catalog.gems_big.body',
        'Stok besar untuk pemain aktif. Premium lebih panjang.',
      ),
      tier: 'power',
    },
    gems_mega: {
      lane: 'Vault',
      body: t(
        'topup.catalog.gems_mega.body',
        'Gems terbesar. Value tertinggi untuk kebutuhan jangka panjang.',
      ),
      tier: 'vault',
    },
    starter_bundle: {
      lane: 'Starter',
      body: t(
        'topup.catalog.starter_bundle.body',
        'Entry-level. Coin, gems, dan utilitas run inti untuk pemain baru.',
      ),
      tier: 'starter',
    },
    progress_bundle: {
      lane: 'Boost',
      body: t(
        'topup.catalog.progress_bundle.body',
        'Percepatan progres. Grant lengkap untuk account growth.',
      ),
      tier: 'core',
    },
    cosmetic_bundle: {
      lane: 'Style',
      body: t(
        'topup.catalog.cosmetic_bundle.body',
        'Kosmetik & shield tambahan. Hemat tanpa kurangi supply gems.',
      ),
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

  const summaryParts = [];

  if (Number(grant.gems || 0) > 0) {
    summaryParts.push(`${formatNumber(grant.gems)} gems`);
  }

  if (Number(grant.coins || 0) > 0) {
    summaryParts.push(`${formatNumber(grant.coins)} coins`);
  }

  Object.entries(grant.powerups || {}).forEach(([key, value]) => {
    if (Number(value || 0) > 0) {
      const displayName = key === 'run_boost' ? 'Run Boost' : key.replace(/_/g, ' ');
      summaryParts.push(`${formatNumber(value)} ${displayName}`);
    }
  });

  return summaryParts.join(' • ');
}

function getProductPolicySummary(product) {
  const bonusPolicy = product?.bonus_policy;
  const checkoutPolicy = product?.checkout_policy;

  if (!bonusPolicy || !checkoutPolicy) {
    return '';
  }

  const parts = [];

  if (bonusPolicy.label) {
    parts.push(bonusPolicy.label);
  }

  if (checkoutPolicy.requires_verified_game_uid) {
    parts.push('UID required');
  }

  parts.push('Auto-credit');

  return parts.join(' • ');
}

function setFeedback(type, message) {
  const feedback = document.getElementById('pageFeedback');
  if (!feedback) return;
  feedback.textContent = message;
  feedback.className = `status-banner status-${type}`;
}

function clearFeedback() {
  const feedback = document.getElementById('pageFeedback');
  if (feedback) {
    feedback.className = 'status-banner hidden';
  }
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

Object.assign(window, {
  isLocalDevelopmentHost,
  getPaymentLabel,
  isEnglishUi,
  getProductDescriptor,
  getProductGrantSummary,
  getProductPolicySummary,
  setFeedback,
  clearFeedback,
  getUidStatusText,
});
