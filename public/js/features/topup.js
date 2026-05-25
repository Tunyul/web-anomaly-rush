// Topup page - Wireframe mode
// Clip-path handled by update-footer-controller.js

document.addEventListener('DOMContentLoaded', () => {
  console.log('Topup page initialized');

  // Initialize state
  if (typeof window.state === 'undefined') {
    window.state = {
      products: [],
      selectedProduct: 'gems_standard',
      selectedPayment: 'card',
      uidStatus: null,
      activeOrder: null,
    };
  }

  // Static products (fallback when API not available)
  window.state.products = [
    {
      id: 'gems_small',
      name: 'Gems Kecil',
      price: 15000,
      currency: 'IDR',
      tier: 'starter',
      icon_class: 'fa-solid fa-gem',
    },
    {
      id: 'gems_standard',
      name: 'Gems Standar',
      price: 35000,
      currency: 'IDR',
      tier: 'core',
      icon_class: 'fa-solid fa-gem',
    },
    {
      id: 'gems_big',
      name: 'Gems Besar',
      price: 75000,
      currency: 'IDR',
      tier: 'power',
      icon_class: 'fa-solid fa-gem',
    },
    {
      id: 'gems_mega',
      name: 'Gems Mega',
      price: 150000,
      currency: 'IDR',
      tier: 'vault',
      icon_class: 'fa-solid fa-gem',
    },
    {
      id: 'starter_bundle',
      name: 'Starter Bundle',
      price: 25000,
      currency: 'IDR',
      tier: 'starter',
      icon_class: 'fa-solid fa-box',
    },
    {
      id: 'progress_bundle',
      name: 'Progress Bundle',
      price: 55000,
      currency: 'IDR',
      tier: 'core',
      icon_class: 'fa-solid fa-rocket',
    },
    {
      id: 'cosmetic_bundle',
      name: 'Cosmetic Bundle',
      price: 45000,
      currency: 'IDR',
      tier: 'power',
      icon_class: 'fa-solid fa-wand-magic-sparkles',
    },
  ];

  // Select first product by default
  window.selectProduct('gems_standard');

  // Initialize selection summary after product selection
  if (typeof window.updateSelectionSummary === 'function') {
    setTimeout(() => window.updateSelectionSummary(), 0);
  }

  // Initialize UID status
  if (typeof window.getCurrentUIDStatus === 'function') {
    window.getCurrentUIDStatus().then((status) => {
      window.state.uidStatus = status;
      if (typeof window.renderGameUidState === 'function') {
        window.renderGameUidState();
      }
      if (typeof window.updatePayButtonState === 'function') {
        window.updatePayButtonState();
      }
    });
  }

  // Initialize account state
  if (typeof window.renderAccountState === 'function') {
    window.renderAccountState();
  }

  // Update pay button state
  if (typeof window.updatePayButtonState === 'function') {
    window.updatePayButtonState();
  }

  // Fetch products from API (async, override static products)
  fetch('/api/v1/topup/products')
    .then((res) => res.json())
    .then((data) => {
      if (data.success && data.data && data.data.length > 0) {
        window.state.products = data.data;
        if (typeof window.renderProducts === 'function') {
          window.renderProducts();
        }
      }
    })
    .catch((err) => {
      console.log('Using static products (API not available):', err.message);
    });

  // Wire up instant pay button
  const btnInstantPay = document.getElementById('btnInstantPay');
  if (btnInstantPay) {
    btnInstantPay.addEventListener('click', async () => {
      const result = await window.instantTopup();
      if (result) {
        window.state.activeOrder = result;
      }
    });
  }
});

// Product selection
window.selectProduct = function (productId) {
  window.state.selectedProduct = productId;
  const product = window.state.products.find((p) => p.id === productId);

  // Update UI
  document.querySelectorAll('.item-card').forEach((card) => {
    const isSelected = card.dataset.productId === productId;
    card.classList.toggle('selected', isSelected);
    card.setAttribute('aria-checked', isSelected ? 'true' : 'false');
    card.setAttribute('tabindex', isSelected ? '0' : '-1');
  });

  // Update selection summary
  if (typeof window.updateSelectionSummary === 'function') {
    window.updateSelectionSummary();
  }

  // Update pay button state
  if (typeof window.updatePayButtonState === 'function') {
    window.updatePayButtonState();
  }

  console.log('Selected product:', productId, product);
};

// Payment selection
window.selectPayment = function (method) {
  window.state.selectedPayment = method;

  document.querySelectorAll('.payment-option').forEach((opt) => {
    const isSelected = opt.dataset.method === method;
    opt.classList.toggle('selected', isSelected);
  });

  if (typeof window.updateSelectionSummary === 'function') {
    window.updateSelectionSummary();
  }
};

// UID verification
window.verifyUID = function () {
  const input = document.getElementById('gameUidInput');
  const gameUid = input?.value?.trim();

  if (!gameUid) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('warning', 'Masukkan Game UID terlebih dahulu');
    }
    return;
  }

  if (typeof window.setFeedback === 'function') {
    window.setFeedback('success', 'UID berhasil diverifikasi');
  }

  // Update UID status
  window.state.uidStatus = {
    linked: true,
    verified: true,
    game_uid: gameUid,
  };

  if (typeof window.renderGameUidState === 'function') {
    window.renderGameUidState();
  }
  if (typeof window.updatePayButtonState === 'function') {
    window.updatePayButtonState();
  }
};

// Instant top-up function
window.instantTopup = async function () {
  const productId = window.state.selectedProduct;
  const product = window.state.products.find((p) => p.id === productId);

  if (!product) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', 'Produk tidak ditemukan');
    }
    return null;
  }

  // Get game UID
  let gameUid = null;
  if (window.state.uidStatus && window.state.uidStatus.game_uid) {
    gameUid = window.state.uidStatus.game_uid;
  } else {
    const input = document.getElementById('gameUidInput');
    gameUid = input?.value?.trim();
  }

  if (!gameUid) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('warning', 'Verifikasi UID terlebih dahulu');
    }
    return null;
  }

  // Get auth token from authSession
  const token =
    typeof window.authSession?.getAccessToken === 'function'
      ? window.authSession.getAccessToken()
      : window.getAuthToken?.() || null;
  if (!token) {
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', 'Silakan login terlebih dahulu');
    }
    return null;
  }

  // Disable buttons and show loading
  const instantBtn = document.getElementById('btnInstantPay');
  const payBtn = document.getElementById('btnPay');
  if (instantBtn) instantBtn.disabled = true;
  if (payBtn) payBtn.disabled = true;

  if (typeof window.setFeedback === 'function') {
    window.setFeedback('info', 'Memproses instant top-up...');
  }
  if (typeof window.updatePayButtonState === 'function') {
    window.updatePayButtonState(true);
  }

  try {
    const response = await fetch('/api/v1/topup/instant', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        product_id: productId,
        game_uid: gameUid,
        payment_method: 'instant',
      }),
    });

    const data = await response.json();

    if (!response.ok || !data.success) {
      throw new Error(data.error || 'Instant top-up gagal');
    }

    // Update UI with results
    if (typeof window.updateSelectionSummary === 'function') {
      window.updateSelectionSummary();
    }
    if (typeof window.updatePayButtonState === 'function') {
      window.updatePayButtonState(false);
    }

    // Update wallet display if available
    if (typeof window.updateWalletDisplay === 'function') {
      window.updateWalletDisplay({
        balance: data.wallet_balance,
        gems: data.wallet_gems,
      });
    }

    if (typeof window.setFeedback === 'function') {
      const grantInfo =
        data.grant_type === 'gems'
          ? `${data.gems_added} Gems`
          : data.grant_type === 'coins'
            ? `${data.coins_added} Coins`
            : `${data.coins_added} Coins, ${data.gems_added} Gems`;

      window.setFeedback('success', `Instant top-up berhasil! +${grantInfo}`);
    }

    console.log('Instant top-up result:', data);
    return data;
  } catch (error) {
    console.error('Instant top-up error:', error);
    if (typeof window.setFeedback === 'function') {
      window.setFeedback('error', error.message || 'Terjadi kesalahan');
    }
    // Re-enable buttons
    if (instantBtn) instantBtn.disabled = false;
    if (payBtn) payBtn.disabled = false;
    if (typeof window.updatePayButtonState === 'function') {
      window.updatePayButtonState(false);
    }
    return null;
  }
};
