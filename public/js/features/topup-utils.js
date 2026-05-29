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
        'Paket kecil untuk isi cepat saat butuh gems instan ke akun yang sudah terverifikasi.',
      ),
      tier: 'starter',
    },
    gems_standard: {
      lane: 'Most chosen',
      body: t(
        'topup.catalog.gems_standard.body',
        'Paket standar yang paling aman untuk repeat purchase dan event belanja reguler.',
      ),
      tier: 'core',
    },
    gems_big: {
      lane: 'Event ready',
      body: t(
        'topup.catalog.gems_big.body',
        'Cadangan gems besar untuk pemain aktif yang ingin stok premium lebih panjang.',
      ),
      tier: 'power',
    },
    gems_mega: {
      lane: 'Heavy spender',
      body: t(
        'topup.catalog.gems_mega.body',
        'Paket gems terbesar dengan value paling tinggi untuk kebutuhan jangka panjang.',
      ),
      tier: 'vault',
    },
    starter_bundle: {
      lane: 'Starter bundle',
      body: t(
        'topup.catalog.starter_bundle.body',
        'Bundle entry-level untuk pemain baru dengan coin, gems, dan utilitas run inti.',
      ),
      tier: 'starter',
    },
    progress_bundle: {
      lane: 'Progress boost',
      body: t(
        'topup.catalog.progress_bundle.body',
        'Bundle percepatan progres dengan grant paling lengkap untuk account growth.',
      ),
      tier: 'core',
    },
    cosmetic_bundle: {
      lane: 'Style lane',
      body: t(
        'topup.catalog.cosmetic_bundle.body',
        'Bundle hemat untuk kosmetik dan shield tambahan tanpa mengorbankan supply gems.',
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

  if (Number(grant.coins || 0) > 0) {
    summaryParts.push(`${formatNumber(grant.coins)} coin`);
  }

  if (Number(grant.gems || 0) > 0) {
    summaryParts.push(`${formatNumber(grant.gems)} gems`);
  }

  Object.entries(grant.powerups || {}).forEach(([key, value]) => {
    if (Number(value || 0) > 0) {
      summaryParts.push(`${formatNumber(value)} ${key.replaceAll('_', ' ')}`);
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
    parts.push('UID verified wajib');
  }

  parts.push('Grant backend only');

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
