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

function getProductDescriptor(product) {
  const descriptors = {
    diamond_100: {
      lane: t('topup.catalog.diamond_100.lane', 'Scout pack'),
      body: t(
        'topup.catalog.diamond_100.body',
        'Isi cepat untuk jalur ringan, trial awal, dan pembelian pertama.',
      ),
      tier: 'starter',
    },
    diamond_550: {
      lane: t('topup.catalog.diamond_550.lane', 'Field pack'),
      body: t(
        'topup.catalog.diamond_550.body',
        'Pilihan tengah yang aman untuk recharge rutin dan event aktif.',
      ),
      tier: 'core',
    },
    portal_pass: {
      lane: t('topup.catalog.portal_pass.lane', 'Monthly Pass'),
      body: t(
        'topup.catalog.portal_pass.body',
        'Klaim diamond harian dan bonus reward track boost bulanan.',
      ),
      tier: 'power',
    },
    rift_vip: {
      lane: t('topup.catalog.rift_vip.lane', 'VIP Pass'),
      body: t(
        'topup.catalog.rift_vip.body',
        'Extra daily claim, diskon store, dan VIP badge khusus.',
      ),
      tier: 'vault',
    },
    clean_run: {
      lane: t('topup.catalog.clean_run.lane', 'Permanent Utility'),
      body: t(
        'topup.catalog.clean_run.body',
        'Hilangkan iklan selamanya. Bermain mulus tanpa jeda.',
      ),
      tier: 'core',
    },
    bundle_starter: {
      lane: t('topup.catalog.bundle_starter.lane', 'Value Bundle'),
      body: t(
        'topup.catalog.bundle_starter.body',
        'Diamond + Portal Pass sekaligus untuk awal yang cepat.',
      ),
      tier: 'power',
    },
  };

  return (
    descriptors[product.id] || {
      lane: t('topup.catalog.default.lane', 'Power Unlock'),
      body: t('topup.catalog.default.body', 'Akses resmi untuk progres akun Anomaly Rush Anda.'),
      tier: 'default',
    }
  );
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
