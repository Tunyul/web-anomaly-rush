const API_URL = '/api/v1';
const getCurrentUser = () => window.authSession.getUser();

const state = {
  products: [],
  selectedProductId: null,
  selectedPayment: 'card',
  activeOrder: null,
  wallet: null,
  uidStatus: null,
};

document.addEventListener('DOMContentLoaded', () => {
  initTopupPage();
});

document.addEventListener('app:language-changed', () => {
  updateSelectionSummary();

  if (state.wallet) {
    document.getElementById('accountBalance').textContent = formatCurrency(
      state.wallet.balance,
      state.wallet.currency || 'IDR',
    );
    document.getElementById('accountGems').textContent = formatNumber(state.wallet.gems || 0);
  }

  if (state.activeOrder) {
    renderOrder(state.activeOrder);
  }

  if (state.uidStatus) {
    renderGameUidState();
  }
});

function bindEvents() {
  document.querySelectorAll('.payment-option').forEach((button) => {
    button.addEventListener('click', () => selectPayment(button.dataset.payment));
  });

  document.getElementById('btnPay').addEventListener('click', processTopup);
  document.getElementById('simulateButton').addEventListener('click', simulateSuccess);
  document.getElementById('linkUidForm').addEventListener('submit', handleLinkUid);
  document.getElementById('verifyUidButton').addEventListener('click', handleVerifyUid);
}

async function initTopupPage() {
  await window.authSession.restoreSession();
  bindEvents();
  renderAccountState();
  fetchProducts();

  if (getCurrentUser()) {
    fetchWallet();
    fetchGameUidStatus();
  }

  updatePayButtonState();
}

function t(key, fallback) {
  if (typeof i18next !== 'undefined') {
    const translated = i18next.t(key);
    if (translated && translated !== key) {
      return translated;
    }
  }

  return fallback;
}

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

function formatCurrency(value, currency = 'IDR') {
  const locale = currency === 'IDR' ? 'id-ID' : 'en-US';

  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: currency === 'IDR' ? 0 : 2,
  }).format(Number(value || 0));
}

function formatNumber(value) {
  const locale = document.documentElement.lang === 'en' ? 'en-US' : 'id-ID';
  return Number(value || 0).toLocaleString(locale);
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

function renderAccountState() {
  const user = getCurrentUser();
  const signedIn = document.getElementById('accountSignedIn');
  const signedOut = document.getElementById('accountSignedOut');
  const uidPanel = document.getElementById('uidPanel');

  if (user) {
    signedIn.classList.remove('hidden');
    signedOut.classList.add('hidden');
    uidPanel.classList.remove('hidden');
    document.getElementById('accountUsername').textContent = user.username || '-';
    document.getElementById('accountHeroName').textContent = user.username || '-';
    document.getElementById('accountUserId').textContent = user.id || '-';
  } else {
    signedIn.classList.add('hidden');
    signedOut.classList.remove('hidden');
    uidPanel.classList.add('hidden');
  }
}

async function fetchWallet() {
  try {
    const response = await window.authSession.fetchWithAuth(`${API_URL}/users/wallet`);

    if (response.status === 401 || response.status === 403) {
      logout();
      return;
    }

    if (!response.ok) {
      setFeedback('warning', t('topup.feedback.wallet_failed', 'Gagal memuat ringkasan wallet.'));
      return;
    }

    const wallet = await response.json();
    state.wallet = wallet;
    document.getElementById('accountBalance').textContent = formatCurrency(
      wallet.balance,
      wallet.currency || 'IDR',
    );
    document.getElementById('accountGems').textContent = formatNumber(wallet.gems || 0);
  } catch (error) {
    console.error(error);
    setFeedback('warning', t('topup.feedback.wallet_failed', 'Gagal memuat ringkasan wallet.'));
  }
}

async function fetchGameUidStatus() {
  if (!getCurrentUser()) {
    return;
  }

  try {
    state.uidStatus = await window.gameUidApi.fetchStatus();
    renderGameUidState();
    updatePayButtonState();
  } catch (error) {
    console.error(error);
    setFeedback('warning', t('uid.status_failed', 'Gagal memuat status Game UID.'));
  }
}

async function fetchProducts() {
  const grid = document.getElementById('productsGrid');

  try {
    const response = await fetch(`${API_URL}/products`);

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    state.products = await response.json();
    renderProducts();
    updateSelectionSummary();
  } catch (error) {
    console.error(error);
    grid.innerHTML = '';

    const emptyState = document.createElement('div');
    emptyState.className = 'grid-loading';
    emptyState.textContent = t('topup.products.error', 'Paket top-up gagal dimuat.');
    grid.appendChild(emptyState);

    setFeedback('error', t('topup.products.error', 'Paket top-up gagal dimuat.'));
  }
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  grid.innerHTML = '';

  state.products.forEach((product) => {
    const descriptor = getProductDescriptor(product);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'item-card';
    button.dataset.productId = product.id;
    button.dataset.productTier = descriptor.tier;
    button.addEventListener('click', () => selectProduct(product.id));

    if (product.bonus) {
      const ribbon = document.createElement('span');
      ribbon.className = 'ribbon';
      ribbon.textContent = product.bonus;
      button.appendChild(ribbon);
    }

    const iconWrap = document.createElement('div');
    iconWrap.className = 'item-icon';

    const icon = document.createElement('i');
    icon.className = product.icon_class || 'fa-solid fa-diamond';
    iconWrap.appendChild(icon);

    const amount = document.createElement('div');
    amount.className = 'item-amount';
    amount.textContent = product.name;

    const lane = document.createElement('span');
    lane.className = 'item-lane';
    lane.textContent = descriptor.lane;

    const note = document.createElement('p');
    note.className = 'item-note';
    note.textContent = descriptor.body;

    const price = document.createElement('div');
    price.className = 'item-price';
    price.textContent = formatCurrency(product.price);

    button.appendChild(iconWrap);
    button.appendChild(lane);
    button.appendChild(amount);
    button.appendChild(note);
    button.appendChild(price);
    grid.appendChild(button);
  });
}

function selectProduct(productId) {
  state.selectedProductId = productId;

  document.querySelectorAll('.item-card').forEach((item) => {
    item.classList.toggle('selected', item.dataset.productId === productId);
  });

  updateSelectionSummary();
  updatePayButtonState();
  clearFeedback();
}

function selectPayment(method) {
  state.selectedPayment = method;

  document.querySelectorAll('.payment-option').forEach((button) => {
    button.classList.toggle('selected', button.dataset.payment === method);
  });

  updateSelectionSummary();
}

function getSelectedProduct() {
  return state.products.find((product) => product.id === state.selectedProductId) || null;
}

function updateSelectionSummary() {
  const product = getSelectedProduct();

  document.getElementById('selectedPackage').textContent = product ? product.name : '-';
  document.getElementById('selectedPayment').textContent = getPaymentLabel(state.selectedPayment);
  document.getElementById('selectedTotal').textContent = product
    ? formatCurrency(product.price, product.currency || 'IDR')
    : formatCurrency(0);
}

function updatePayButtonState(isLoading = false) {
  const button = document.getElementById('btnPay');
  const canSubmit = Boolean(getCurrentUser() && getSelectedProduct() && state.uidStatus?.verified);
  button.disabled = !canSubmit || isLoading;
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

function renderGameUidState() {
  const user = getCurrentUser();
  const status = state.uidStatus;
  const uidValue = document.getElementById('uidValue');
  const uidStatusValue = document.getElementById('uidStatusValue');
  const uidPlayerSummary = document.getElementById('uidPlayerSummary');
  const uidBanner = document.getElementById('uidBanner');
  const uidChallengeCard = document.getElementById('uidChallengeCard');
  const uidChallengeCode = document.getElementById('uidChallengeCode');
  const uidChallengeInstructions = document.getElementById('uidChallengeInstructions');
  const gameUidInput = document.getElementById('gameUidInput');

  uidValue.textContent = status?.game_uid || t('uid.not_linked', 'Belum tertaut');
  uidStatusValue.textContent = getUidStatusText(status);
  gameUidInput.value = status?.game_uid || '';

  if (status?.player_summary) {
    const summary = status.player_summary;
    uidPlayerSummary.textContent = `${summary.player_name} • Lv ${summary.level} • ${summary.region}`;
    uidPlayerSummary.classList.remove('hidden');
    document.getElementById('accountHeroName').textContent =
      summary.player_name || user?.username || '-';
  } else {
    uidPlayerSummary.classList.add('hidden');
    document.getElementById('accountHeroName').textContent = user?.username || '-';
  }

  if (!status?.linked) {
    uidBanner.textContent = t('uid.link_required', 'Link Game UID dulu sebelum top-up dibuka.');
    uidBanner.className = 'status-banner status-warning';
    uidChallengeCard.classList.add('hidden');
  } else if (!status.verified) {
    uidBanner.textContent = t(
      'uid.verification_required',
      'Selesaikan challenge lalu konfirmasi verifikasi agar top-up aktif.',
    );
    uidBanner.className = 'status-banner status-warning';
    uidChallengeCard.classList.remove('hidden');
    uidChallengeCode.textContent = status.challenge?.challenge_code || '-';
    uidChallengeInstructions.textContent =
      status.challenge?.instructions ||
      t('uid.challenge_help', 'Gunakan kode challenge ini lalu konfirmasi verifikasi.');
  } else {
    uidBanner.textContent = t(
      'uid.verified_note',
      'Top-up akan diarahkan ke Game UID terverifikasi ini.',
    );
    uidBanner.className = 'status-banner status-success';
    uidChallengeCard.classList.add('hidden');
  }

  uidBanner.classList.remove('hidden');
}

async function handleLinkUid(event) {
  event.preventDefault();

  if (!getCurrentUser()) {
    setFeedback(
      'warning',
      t('topup.feedback.login_required', 'Login diperlukan untuk membuat pesanan.'),
    );
    return;
  }

  const gameUidInput = document.getElementById('gameUidInput');
  const nextGameUid = gameUidInput.value.trim();

  if (!nextGameUid) {
    setFeedback('warning', t('uid.input_required', 'Game UID wajib diisi.'));
    return;
  }

  try {
    state.uidStatus = await window.gameUidApi.link(nextGameUid);
    renderGameUidState();
    updatePayButtonState();
    setFeedback(
      'success',
      t(
        'uid.link_success',
        'Game UID berhasil ditautkan. Selesaikan challenge lalu konfirmasi verifikasi.',
      ),
    );
  } catch (error) {
    console.error(error);

    if (error.status === 401 || error.status === 403) {
      logout();
      return;
    }

    setFeedback('error', error.message || t('uid.link_failed', 'Gagal menautkan Game UID.'));
  }
}

async function handleVerifyUid() {
  const challengeToken = state.uidStatus?.challenge?.challenge_token;

  if (!challengeToken) {
    setFeedback(
      'warning',
      t('uid.challenge_missing', 'Mulai link Game UID dulu sebelum verifikasi.'),
    );
    return;
  }

  try {
    state.uidStatus = await window.gameUidApi.verify(challengeToken);
    renderGameUidState();
    updatePayButtonState();
    setFeedback('success', t('uid.verify_success', 'Game UID berhasil diverifikasi.'));
  } catch (error) {
    console.error(error);

    if (error.status === 401 || error.status === 403) {
      setFeedback('error', error.message || t('uid.verify_failed', 'Verifikasi Game UID gagal.'));
      return;
    }

    setFeedback('error', error.message || t('uid.verify_failed', 'Verifikasi Game UID gagal.'));
  }
}

function renderOrder(order, statusOverride) {
  state.activeOrder = statusOverride ? { ...order, status: statusOverride } : order;

  document.getElementById('orderCard').classList.remove('hidden');
  document.getElementById('orderIdValue').textContent = state.activeOrder.order_id;
  document.getElementById('orderStatusValue').textContent = String(
    state.activeOrder.status,
  ).toUpperCase();
  document.getElementById('orderAmountValue').textContent = formatCurrency(
    state.activeOrder.amount,
    state.activeOrder.currency || 'IDR',
  );

  const paymentLink = document.getElementById('paymentLink');
  const hasPaymentUrl = Boolean(state.activeOrder.payment_url);
  paymentLink.href = hasPaymentUrl ? state.activeOrder.payment_url : '#';
  paymentLink.classList.toggle('hidden', !hasPaymentUrl);

  const simulateButton = document.getElementById('simulateButton');
  const canSimulate = isLocalDevelopmentHost(window.location.hostname);
  simulateButton.classList.toggle('hidden', !canSimulate || !state.activeOrder.mock_mode);
}

async function processTopup() {
  clearFeedback();

  if (!getCurrentUser()) {
    setFeedback(
      'warning',
      t('topup.feedback.login_required', 'Login diperlukan untuk membuat pesanan.'),
    );
    return;
  }

  const product = getSelectedProduct();

  if (!state.uidStatus?.verified) {
    setFeedback(
      'warning',
      t('uid.topup_locked', 'Link dan verifikasi Game UID dulu sebelum top-up.'),
    );
    return;
  }

  if (!product) {
    setFeedback(
      'warning',
      t('topup.feedback.select_package', 'Pilih paket top-up terlebih dahulu.'),
    );
    return;
  }

  updatePayButtonState(true);

  try {
    const response = await window.authSession.fetchWithAuth(`${API_URL}/topup/create-order`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        product_id: product.id,
        payment_method: state.selectedPayment,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setFeedback('error', data.error || t('topup.feedback.order_failed', 'Pesanan gagal dibuat.'));
      return;
    }

    renderOrder(data);
    setFeedback(
      'success',
      t('topup.feedback.order_created', 'Pesanan berhasil dibuat dan menunggu pembayaran.'),
    );
  } catch (error) {
    console.error(error);
    setFeedback('error', t('topup.feedback.order_failed', 'Pesanan gagal dibuat.'));
  } finally {
    updatePayButtonState(false);
  }
}

async function simulateSuccess() {
  if (!state.activeOrder) {
    return;
  }

  try {
    const response = await window.authSession.fetchWithAuth(
      `${API_URL}/topup/dev/simulate-success`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          order_id: state.activeOrder.order_id,
        }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      setFeedback(
        'warning',
        data.error ||
          t('topup.feedback.simulate_unavailable', 'Simulator pembayaran tidak tersedia.'),
      );
      return;
    }

    renderOrder(state.activeOrder, data.status || 'success');
    setFeedback(
      'success',
      t('topup.feedback.simulate_success', 'Pembayaran berhasil disimulasikan. Wallet diperbarui.'),
    );
    document.getElementById('simulateButton').classList.add('hidden');
    fetchWallet();
  } catch (error) {
    console.error(error);
    setFeedback(
      'error',
      t('topup.feedback.simulate_unavailable', 'Simulator pembayaran tidak tersedia.'),
    );
  }
}

function logout() {
  window.authSession.logout('/login?redirect=/topup');
}
