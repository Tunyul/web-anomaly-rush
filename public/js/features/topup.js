const STATIC_TOPUP_PRODUCTS = [
  {
    id: 'gems_small',
    name: 'Gems Small Pack',
    price: 15000,
    currency: 'IDR',
    tier: 'starter',
    icon_class: 'fa-solid fa-gem',
    grant: { gems: 100 },
  },
  {
    id: 'gems_standard',
    name: 'Gems Standard Pack',
    price: 45000,
    currency: 'IDR',
    tier: 'core',
    icon_class: 'fa-solid fa-gem',
    grant: { gems: 330 },
  },
  {
    id: 'gems_big',
    name: 'Gems Big Pack',
    price: 99000,
    currency: 'IDR',
    tier: 'power',
    icon_class: 'fa-solid fa-gem',
    grant: { gems: 950 },
  },
  {
    id: 'gems_mega',
    name: 'Gems Mega Pack',
    price: 199000,
    currency: 'IDR',
    tier: 'vault',
    icon_class: 'fa-solid fa-gem',
    grant: { gems: 2500 },
  },
  {
    id: 'starter_bundle',
    name: 'Starter Bundle',
    price: 29000,
    currency: 'IDR',
    tier: 'starter',
    icon_class: 'fa-solid fa-box',
    grant: { coins: 1000, gems: 100 },
  },
  {
    id: 'progress_bundle',
    name: 'Progress Bundle',
    price: 59000,
    currency: 'IDR',
    tier: 'core',
    icon_class: 'fa-solid fa-rocket',
    grant: { coins: 2500, gems: 250 },
  },
  {
    id: 'cosmetic_bundle',
    name: 'Cosmetic Bundle',
    price: 49000,
    currency: 'IDR',
    tier: 'power',
    icon_class: 'fa-solid fa-wand-magic-sparkles',
    grant: { coins: 1500, gems: 200 },
  },
];

const PRODUCT_ICON_ASSETS = {
  gems_small: 'assets/products/diamond-1024x1024.png',
  gems_standard: 'assets/products/diamond-1024x1024.png',
  gems_big: 'assets/products/diamond-1024x1024.png',
  gems_mega: 'assets/products/diamond-1024x1024.png',
  starter_bundle: 'assets/icons/icon_coin2x_96x96.png',
  progress_bundle: 'assets/icons/icon_boost_96x96.png',
  cosmetic_bundle: 'assets/icons/icon_shield.png',
};

function ensureTopupState() {
  if (typeof window.state === 'undefined') {
    window.state = {};
  }

  window.state.products = Array.isArray(window.state.products)
    ? window.state.products
    : STATIC_TOPUP_PRODUCTS.slice();
  window.state.selectedProduct = window.state.selectedProduct || 'gems_standard';
  window.state.selectedPayment = window.state.selectedPayment || 'card';
  window.state.uidStatus = window.state.uidStatus || null;
  window.state.activeOrder = window.state.activeOrder || null;
}

function normalizeIconClass(iconClass) {
  const raw = String(iconClass || '').trim();

  if (!raw) {
    return 'fa-solid fa-gem';
  }

  if (raw.includes('fa-solid') || raw.includes('fa-regular') || raw.includes('fa-brands')) {
    return raw;
  }

  return `fa-solid ${raw}`;
}

function normalizeTopupProduct(product) {
  return {
    ...product,
    price: Number(product.price ?? product.pricing?.amount ?? 0),
    currency: product.currency || product.pricing?.currency || 'IDR',
    icon_class: normalizeIconClass(product.icon_class),
    icon_asset: product.icon_asset || PRODUCT_ICON_ASSETS[product.id] || null,
  };
}

async function parseJsonResponse(response) {
  const raw = await response.text();
  return raw ? JSON.parse(raw) : null;
}

function getApiError(payload, fallback) {
  if (payload?.error) {
    return payload.error;
  }

  if (Array.isArray(payload?.errors) && payload.errors.length) {
    return payload.errors[0].msg || fallback;
  }

  return fallback;
}

function requireTopupSession(navigate = true) {
  if (window.authSession?.hasSession?.()) {
    return true;
  }

  if (navigate) {
    window.location.href = '/login?redirect=%2Ftopup';
    return false;
  }

  if (typeof window.setFeedback === 'function') {
    window.setFeedback('warning', 'Login diperlukan sebelum membuat pesanan.');
  }

  return false;
}

async function refreshUidStatus() {
  if (!window.authSession?.hasSession?.() || !window.gameUidApi?.fetchStatus) {
    window.state.uidStatus = {
      linked: false,
      verified: false,
      game_uid: null,
      topup_locked: true,
    };
    return window.state.uidStatus;
  }

  window.state.uidStatus = await window.gameUidApi.fetchStatus();
  return window.state.uidStatus;
}

function renderTopupUi() {
  if (typeof window.renderProducts === 'function') {
    window.renderProducts();
  }

  if (typeof window.renderAccountState === 'function') {
    window.renderAccountState();
  }

  if (typeof window.renderGameUidState === 'function') {
    window.renderGameUidState();
  }

  if (typeof window.renderOrderStatus === 'function') {
    window.renderOrderStatus(window.state.activeOrder);
  }

  if (typeof window.updateSelectionSummary === 'function') {
    window.updateSelectionSummary();
  }

  if (typeof window.updatePayButtonState === 'function') {
    window.updatePayButtonState();
  }
}

function attachTopupEvents() {
  function getLoginRedirectUrl() {
    return '/login?redirect=%2Ftopup';
  }

  function isUserLoggedIn() {
    return window.authSession?.hasSession?.();
  }

  document.querySelectorAll('.payment-option, .payment-method-full').forEach((option) => {
    option.addEventListener('click', (event) => {
      if (!isUserLoggedIn()) {
        event.preventDefault();
        window.location.href = getLoginRedirectUrl();
        return;
      }
      window.selectPayment(option.dataset.method);
    });
  });

  const verifyUidButton = document.getElementById('btnVerifyUid');
  if (verifyUidButton) {
    verifyUidButton.addEventListener('click', () => window.verifyUID());
  }

  const uidInput = document.getElementById('gameUidInput');
  if (uidInput) {
    uidInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        window.verifyUID();
      }
    });
  }

  const confirmUidButton = document.getElementById('btnConfirmUid');
  if (confirmUidButton) {
    confirmUidButton.addEventListener('click', () => window.confirmUIDChallenge());
  }

  const payButton = document.getElementById('btnPay');
  if (payButton) {
    payButton.addEventListener('click', (event) => {
      event.preventDefault();
      if (payButton.disabled && !isUserLoggedIn()) {
        window.location.href = getLoginRedirectUrl();
        return;
      }
      if (payButton.disabled) {
        return;
      }
      window.createTopupOrder();
    });
  }

  const sidebarPayButton = document.getElementById('btnPaySidebar');
  if (sidebarPayButton) {
    sidebarPayButton.addEventListener('click', (event) => {
      event.preventDefault();
      if (sidebarPayButton.disabled) {
        const user = getCurrentUser();
        if (!user) {
          window.location.href = '/login?redirect=%2Ftopup';
          return;
        }
        return;
      }
      window.createTopupOrder();
    });
  }

  const simulateButton = document.getElementById('simulateButton');
  if (simulateButton) {
    simulateButton.addEventListener('click', () => window.simulateTopupSuccess());
  }
}

async function loadPublishedProducts() {
  try {
    const response = await fetch('/api/v1/topup/products');
    const payload = await parseJsonResponse(response);

    if (!response.ok || !payload?.success || !Array.isArray(payload.data)) {
      throw new Error(getApiError(payload, 'Katalog top-up gagal dimuat.'));
    }

    window.state.products = payload.data.map(normalizeTopupProduct);

    const selectedStillExists = window.state.products.some(
      (product) => product.id === window.state.selectedProduct,
    );
    window.state.selectedProduct = selectedStillExists
      ? window.state.selectedProduct
      : window.state.products[0]?.id;

    if (typeof window.renderProducts === 'function') {
      window.renderProducts();
    }

    window.selectProduct(window.state.selectedProduct);
  } catch (error) {
    console.warn('Using static products:', error.message);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  ensureTopupState();
  window.state.products = STATIC_TOPUP_PRODUCTS.map(normalizeTopupProduct);

  attachTopupEvents();
  renderTopupUi();
  window.selectProduct(window.state.selectedProduct);
  window.selectPayment(window.state.selectedPayment);

  refreshUidStatus()
    .then(() => renderTopupUi())
    .catch((error) => {
      console.warn('UID status unavailable:', error.message);
      window.state.uidStatus = {
        linked: false,
        verified: false,
        game_uid: null,
        topup_locked: true,
      };
      renderTopupUi();
    });

  loadPublishedProducts();
});

window.selectProduct = function (productId) {
  if (!productId) {
    return;
  }

  window.state.selectedProduct = productId;

  document.querySelectorAll('.item-card').forEach((card) => {
    const isSelected = card.dataset.productId === productId;
    card.classList.toggle('selected', isSelected);
    card.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    card.setAttribute('tabindex', isSelected ? '0' : '-1');
  });

  if (typeof window.updateSelectionSummary === 'function') {
    window.updateSelectionSummary();
  }

  if (typeof window.updatePayButtonState === 'function') {
    window.updatePayButtonState();
  }
};

// Only define selectPayment if not already provided by topup-ui.js
if (typeof window.selectPayment !== 'function') {
  window.selectPayment = function (method) {
    if (!method) {
      return;
    }

    window.state.selectedPayment = method;

    document.querySelectorAll('.payment-option, .payment-method-full').forEach((option) => {
      const isSelected = option.dataset.method === method;
      option.classList.toggle('selected', isSelected);
      option.classList.toggle('payment-method-full--active', isSelected);
      option.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    });

    if (typeof window.updateSelectionSummary === 'function') {
      window.updateSelectionSummary();
    }

    if (typeof window.updatePayButtonState === 'function') {
      window.updatePayButtonState();
    }
  };
}

window.getCurrentUIDStatus = refreshUidStatus;

window.verifyUID = async function () {
  const input = document.getElementById('gameUidInput');
  const gameUid = input?.value?.trim();

  if (!gameUid) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('warning', 'Masukkan Game UID terlebih dahulu.');
    }
    return;
  }

  if (!requireTopupSession(true)) {
    return;
  }

  if (!window.gameUidApi?.link) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', 'API Game UID tidak tersedia.');
    }
    return;
  }

  if (typeof window.setFeedback === 'function') {
    window.setFeedback('info', 'Menautkan Game UID...');
  }

  try {
    window.state.uidStatus = await window.gameUidApi.link(gameUid);
    renderTopupUi();

    if (typeof window.setFeedback === 'function') {
      window.setFeedback('success', 'Game UID tertaut. Selesaikan challenge lalu klik Konfirmasi.');
    }
  } catch (error) {
    console.error(error);

    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', error.message || 'Gagal menautkan Game UID.');
    }
  }
};

window.confirmUIDChallenge = async function () {
  if (!requireTopupSession(true)) {
    return;
  }

  const challengeToken = window.state.uidStatus?.challenge?.challenge_token;

  if (!challengeToken) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('warning', 'Tautkan Game UID dulu sebelum konfirmasi.');
    }
    return;
  }

  if (typeof window.setFeedback === 'function') {
    window.setFeedback('info', 'Mengonfirmasi challenge UID...');
  }

  try {
    window.state.uidStatus = await window.gameUidApi.verify(challengeToken);
    renderTopupUi();

    if (typeof window.setFeedback === 'function') {
      window.setFeedback('success', 'Game UID terverifikasi. Checkout sudah terbuka.');
    }
  } catch (error) {
    console.error(error);

    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', error.message || 'Verifikasi Game UID gagal.');
    }
  }
};

window.createTopupOrder = async function () {
  const product = window.getSelectedProduct?.();

  if (!product) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', 'Produk tidak ditemukan.');
    }
    return;
  }

  if (!requireTopupSession()) {
    return;
  }

  if (!window.state.uidStatus?.verified) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('warning', 'Verifikasi Game UID sebelum membuat pesanan.');
    }
    return;
  }

  const payButton = document.getElementById('btnPay');

  if (typeof window.updatePayButtonState === 'function') {
    window.updatePayButtonState(true);
  }

  if (payButton) {
    payButton.setAttribute('aria-busy', 'true');
  }

  if (typeof window.setFeedback === 'function') {
    window.setFeedback('info', 'Membuat pesanan...');
  }

  try {
    const response = await window.authSession.fetchWithAuth('/api/v1/topup/create-order', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        product_id: product.id,
        payment_method: window.state.selectedPayment,
      }),
    });
    const payload = await parseJsonResponse(response);

    if (!response.ok) {
      throw new Error(getApiError(payload, 'Gagal membuat pesanan.'));
    }

    window.state.activeOrder = payload;

    if (typeof window.renderOrder === 'function') {
      window.renderOrder(payload);
    } else if (typeof window.renderOrderStatus === 'function') {
      window.renderOrderStatus(payload);
    }

    if (typeof window.setFeedback === 'function') {
      window.setFeedback('success', 'Pesanan dibuat. Buka link pembayaran untuk melanjutkan.');
    }

    document.getElementById('orderStatusCard')?.scrollIntoView({
      behavior: 'smooth',
      block: 'nearest',
    });
  } catch (error) {
    console.error(error);

    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', error.message || 'Gagal membuat pesanan.');
    }
  } finally {
    if (payButton) {
      payButton.removeAttribute('aria-busy');
    }

    if (typeof window.updatePayButtonState === 'function') {
      window.updatePayButtonState(false);
    }
  }
};

window.simulateTopupSuccess = async function () {
  const orderId = window.state.activeOrder?.order_id;

  if (!orderId) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('warning', 'Belum ada pesanan untuk disimulasikan.');
    }
    return;
  }

  try {
    const response = await window.authSession.fetchWithAuth('/api/v1/topup/dev/simulate-success', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ order_id: orderId }),
    });
    const payload = await parseJsonResponse(response);

    if (!response.ok) {
      throw new Error(getApiError(payload, 'Simulasi pembayaran gagal.'));
    }

    window.state.activeOrder = {
      ...window.state.activeOrder,
      status: payload.status,
      transaction_status: payload.status,
    };
    window.renderOrderStatus?.(window.state.activeOrder);

    if (typeof window.setFeedback === 'function') {
      window.setFeedback('success', `Status pesanan: ${String(payload.status).toUpperCase()}.`);
    }
  } catch (error) {
    console.error(error);

    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', error.message || 'Simulasi pembayaran gagal.');
    }
  }
};
