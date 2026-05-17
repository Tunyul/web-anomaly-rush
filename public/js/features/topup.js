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

// Sidebar clipping and content clipping functionality (from help page)
document.addEventListener('DOMContentLoaded', () => {
  initTopupPage();
  initSidebarClipping();
});

document.addEventListener('app:language-changed', () => {
  updateSelectionSummary();

  if (state.wallet) {
    document.getElementById('accountBalance').textContent =
      `${formatNumber(state.wallet.balance)} coin`;
    document.getElementById('accountGems').textContent = formatNumber(state.wallet.gems || 0);
  }

  if (state.activeOrder) {
    renderOrder(state.activeOrder);
  }

  if (state.uidStatus) {
    renderGameUidState();
  }
});

function bindRadioGroupKeyboardNav(containerSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.addEventListener('keydown', (event) => {
    const { key } = event;
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(key)) {
      return;
    }

    event.preventDefault();

    const radios = Array.from(container.querySelectorAll('[role="radio"]'));
    if (!radios.length) return;

    const focusedRadio = document.activeElement;
    let currentIndex = radios.findIndex((radio) => radio === focusedRadio);

    if (currentIndex === -1) {
      const checkedIndex = radios.findIndex(
        (radio) => radio.getAttribute('aria-checked') === 'true',
      );
      currentIndex = checkedIndex > -1 ? checkedIndex : 0;
    }

    let nextIndex;
    if (key === 'ArrowRight' || key === 'ArrowDown') {
      nextIndex = (currentIndex + 1) % radios.length;
    } else {
      nextIndex = (currentIndex - 1 + radios.length) % radios.length;
    }

    radios[nextIndex]?.click();
  });
}

function bindEvents() {
  document.querySelectorAll('.payment-option').forEach((button) => {
    button.addEventListener('click', () => selectPayment(button.dataset.payment));
  });

  const btnPay = document.getElementById('btnPay');
  if (btnPay) btnPay.addEventListener('click', processTopup);

  const simulateButton = document.getElementById('simulateButton');
  if (simulateButton) simulateButton.addEventListener('click', simulateSuccess);

  const linkUidForm = document.getElementById('linkUidForm');
  if (linkUidForm) linkUidForm.addEventListener('submit', handleLinkUid);

  const verifyUidButton = document.getElementById('verifyUidButton');
  if (verifyUidButton) verifyUidButton.addEventListener('click', handleVerifyUid);

  const copyChallengeButton = document.getElementById('copyChallengeButton');
  if (copyChallengeButton) copyChallengeButton.addEventListener('click', copyChallengeCode);

  bindRadioGroupKeyboardNav('#productsGrid');
  bindRadioGroupKeyboardNav('.payment-methods');
}

async function initTopupPage() {
  clearFeedback();
  const orderCard = document.getElementById('orderCard');
  if (orderCard) orderCard.classList.add('hidden');

  state.activeOrder = null;
  state.selectedProductId = null;
  state.wallet = null;
  state.uidStatus = null;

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

async function fetchWallet() {
  try {
    const response = await window.authSession.fetchWithAuth(`${API_URL}/users/wallet`);

    if (response.status === 401 || response.status === 403) {
      window.authSession.clear();
      renderAccountState();
      updatePayButtonState();
      return;
    }

    if (!response.ok) {
      setFeedback('warning', t('topup.feedback.wallet_failed', 'Gagal memuat ringkasan wallet.'));
      return;
    }

    const wallet = await response.json();
    state.wallet = wallet;
    document.getElementById('accountBalance').textContent = `${formatNumber(wallet.balance)} coin`;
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
    if (error.status === 401 || error.status === 403) {
      window.authSession.clear();
      renderAccountState();
      updatePayButtonState();
      return;
    }

    console.error(error);
    setFeedback('warning', t('uid.status_failed', 'Gagal memuat status Game UID.'));
  }
}

async function fetchProducts() {
  const grid = document.getElementById('productsGrid');

  const hasExistingData = state.products && state.products.length > 0;

  if (grid && !hasExistingData) {
    grid.innerHTML =
      '<div class="grid-loading"><i class="fa-solid fa-spinner fa-spin" style="margin-right: 10px;"></i> Memuat Paket...</div>';
  } else if (grid) {
    grid.style.opacity = '0.6';
  }

  try {
    const response = await fetch(`${API_URL}/topup/products`);

    if (!response.ok) {
      throw new Error('Failed to fetch products');
    }

    const result = await response.json();
    state.products = result.data || [];

    if (grid) {
      grid.style.opacity = '1';
    }

    renderProducts();
    updateSelectionSummary();
  } catch (error) {
    console.error(error);

    if (grid) {
      grid.style.opacity = '1';
      grid.innerHTML = '';
      const emptyState = document.createElement('div');
      emptyState.className = 'grid-loading';
      emptyState.textContent = t('topup.products.error', 'Paket top-up gagal dimuat.');
      grid.appendChild(emptyState);
    }

    setFeedback('error', t('topup.products.error', 'Paket top-up gagal dimuat.'));
  }
}

function selectProduct(productId) {
  state.selectedProductId = productId;

  document.querySelectorAll('.item-card').forEach((item) => {
    const isSelected = item.dataset.productId === productId;
    item.classList.toggle('selected', isSelected);
    item.setAttribute('aria-checked', String(isSelected));
    item.setAttribute('tabindex', isSelected ? '0' : '-1');
    if (isSelected) {
      item.focus();
    }
  });

  updateSelectionSummary();
  updatePayButtonState();
  clearFeedback();

  if (window.innerWidth <= 768) {
    const paymentSection = document.querySelector('.payment-methods');
    if (paymentSection) {
      paymentSection.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }
}

function selectPayment(method) {
  state.selectedPayment = method;

  document.querySelectorAll('.payment-option').forEach((button) => {
    const isSelected = button.dataset.payment === method;
    button.classList.toggle('selected', isSelected);
    button.setAttribute('aria-checked', String(isSelected));
    button.setAttribute('tabindex', isSelected ? '0' : '-1');
    if (isSelected) {
      button.focus();
    }
  });

  updateSelectionSummary();
}

function getSelectedProduct() {
  return state.products.find((product) => product.id === state.selectedProductId) || null;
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

    const challengeCard = document.getElementById('uidChallengeCard');
    if (challengeCard && !challengeCard.classList.contains('hidden')) {
      // Scroll into view for visual users
      challengeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      // Move focus for keyboard/screen reader users
      const copyButton = document.getElementById('copyChallengeButton');
      if (copyButton) {
        copyButton.focus();
      }
    }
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
    window.setTimeout(() => {
      window.location.href = data.tracking_url || `/orders/${encodeURIComponent(data.order_id)}`;
    }, 500);
  } catch (error) {
    console.error(error);
    setFeedback('error', t('topup.feedback.order_failed', 'Pesanan gagal dibuat.'));
  } finally {
    updatePayButtonState(false);
  }
}

async function simulateSuccess() {
  if (!state.activeOrder?.order_id) {
    return;
  }

  const simulateButton = document.getElementById('simulateButton');
  if (simulateButton) {
    simulateButton.disabled = true;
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

    const raw = await response.text();
    const data = raw && raw.trim().startsWith('{') ? JSON.parse(raw) : {};

    if (!response.ok) {
      setFeedback(
        'warning',
        data.error ||
          t('topup.feedback.simulate_unavailable', 'Simulator pembayaran tidak tersedia.'),
      );
      if (simulateButton) simulateButton.disabled = false;
      return;
    }

    renderOrder(state.activeOrder, data.status || 'success');
    setFeedback(
      'success',
      t('topup.feedback.simulate_success', 'Pembayaran berhasil disimulasikan. Wallet diperbarui.'),
    );
    if (simulateButton) simulateButton.classList.add('hidden');
    fetchWallet();
  } catch (error) {
    console.error(error);
    setFeedback(
      'error',
      t('topup.feedback.simulate_unavailable', 'Simulator pembayaran tidak tersedia.'),
    );
    if (simulateButton) simulateButton.disabled = false;
  }
}

async function copyChallengeCode() {
  const code = state.uidStatus?.challenge?.challenge_code;
  if (!code) return;

  try {
    await navigator.clipboard.writeText(code);
    setFeedback('success', t('uid.copy_success', 'Kode challenge disalin.'));
  } catch (err) {
    console.error('Failed to copy challenge code:', err);
    setFeedback('error', t('uid.copy_failed', 'Gagal menyalin kode challenge.'));
  }
}

function logout() {
  window.authSession.logout('/login?redirect=/topup');
}

// Sidebar clipping and content clipping functionality (from help page)
function initSidebarClipping() {
  const sidebar = document.querySelector('.topup-sidebar');
  if (!sidebar) return;

  const sidebarCard = sidebar.querySelector('.sidebar-card');
  if (!sidebarCard) return;

  // Set initial clip-path
  updateSidebarClipPath();

  // Update clip-path on scroll
  const scrollContainer = document.querySelector('.topup-page-scrollable');
  if (scrollContainer) {
    scrollContainer.addEventListener('scroll', () => {
      requestAnimationFrame(updateSidebarClipPath);
    });
  } else {
    window.addEventListener('scroll', () => {
      requestAnimationFrame(updateSidebarClipPath);
    });
  }

  // Update clip-path on resize
  window.addEventListener('resize', () => {
    requestAnimationFrame(updateSidebarClipPath);
  });
}

function updateSidebarClipPath() {
  const sidebar = document.querySelector('.topup-sidebar');
  if (!sidebar) return;

  const sidebarCard = sidebar.querySelector('.sidebar-card');
  if (!sidebarCard) return;

  const rect = sidebarCard.getBoundingClientRect();
  const viewportHeight = window.innerHeight;

  // Calculate how much of the card is visible
  const visibleTop = Math.max(0, -rect.top);
  const visibleBottom = Math.max(0, rect.bottom - viewportHeight);
  const cardHeight = rect.height;

  // Apply clip-path to hide overflow
  if (visibleTop > 0 || visibleBottom > 0) {
    const clipTop = visibleTop;
    const clipBottom = cardHeight - visibleBottom;
    sidebarCard.style.clipPath = `inset(${clipTop}px 0 ${visibleBottom}px 0)`;
  } else {
    sidebarCard.style.clipPath = 'none';
  }
}

window.selectProduct = selectProduct;
