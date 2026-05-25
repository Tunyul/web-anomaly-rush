const topupAvatarProfiles = [
  'assets/profile/profile_basic.png',
  'assets/profile/profile_explorer.png',
  'assets/profile/profile_astro_blue.png',
  'assets/profile/profile_premium.png',
  'assets/profile/profile_robot.png',
  'assets/profile/profile_pirate_v2.png',
];

const topupAvatarBorders = [
  'assets/profile/borders/border_neon_v2.png',
  'assets/profile/borders/border_gold_premium.png',
  'assets/profile/borders/border_cyber.png',
  'assets/profile/borders/border_shadow_v2.png',
];

// Helper functions
function getCurrentUser() {
  return window.authSession?.getUser() || null;
}

function getSelectedProduct() {
  if (!window.state?.selectedProduct || !window.state?.products) {
    return null;
  }
  return window.state.products.find((p) => p.id === window.state.selectedProduct) || null;
}

function hydrateAccountAvatar(user) {
  const stableIndex = Number(user?.id || 0);
  const avatarImage = document.getElementById('accountAvatarImage');
  const avatarBorder = document.getElementById('accountAvatarBorder');

  if (avatarImage) {
    avatarImage.src = topupAvatarProfiles[stableIndex % topupAvatarProfiles.length];
    avatarImage.alt = user?.username || 'Player avatar';
  }

  if (avatarBorder) {
    avatarBorder.src = topupAvatarBorders[stableIndex % topupAvatarBorders.length];
    avatarBorder.alt = '';
  }
}

function syncAccountRailSignals() {
  const sessionBadge = document.getElementById('accountSessionBadge');
  const uidBadge = document.getElementById('accountUidBadge');

  if (sessionBadge) {
    sessionBadge.textContent = getCurrentUser()
      ? t('topup.account.session_active', 'Login aktif')
      : t('topup.account.session_inactive', 'Belum login');
  }

  if (!uidBadge) {
    return;
  }

  const status = state.uidStatus;

  if (!getCurrentUser()) {
    uidBadge.className = 'player-chip player-chip-muted';
    uidBadge.textContent = t('topup.account.uid_locked', 'Checkout terkunci');
    return;
  }

  if (!status) {
    uidBadge.className = 'player-chip player-chip-info';
    uidBadge.textContent = t('topup.account.uid_loading', 'Memuat UID...');
    return;
  }

  if (!status.linked) {
    uidBadge.className = 'player-chip player-chip-warning';
    uidBadge.textContent = t('topup.account.uid_unlinked', 'UID belum tertaut');
    return;
  }

  if (!status.verified) {
    uidBadge.className = 'player-chip player-chip-warning';
    uidBadge.textContent = t('topup.account.uid_pending', 'UID menunggu verifikasi');
    return;
  }

  uidBadge.className = 'player-chip player-chip-success';
  uidBadge.textContent = t('topup.account.uid_verified', 'UID terverifikasi');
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
    hydrateAccountAvatar(user);
    syncAccountRailSignals();
  } else {
    signedIn.classList.add('hidden');
    signedOut.classList.remove('hidden');
    uidPanel.classList.add('hidden');
    syncAccountRailSignals();
  }
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  if (!state.products.length) {
    grid.innerHTML =
      '<div class="transaction-empty">Katalog top up belum tersedia. Coba refresh beberapa saat lagi.</div>';
    return;
  }

  state.products.forEach((product, index) => {
    const descriptor = getProductDescriptor(product);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'item-card';
    button.dataset.productId = product.id;
    button.dataset.productTier = descriptor.tier;
    button.setAttribute('role', 'radio');
    button.setAttribute('aria-checked', 'false');
    button.setAttribute('tabindex', index === 0 ? '0' : '-1');
    button.addEventListener('click', () => selectProduct(product.id));

    if (product.bonus) {
      const ribbon = document.createElement('span');
      ribbon.className = 'ribbon';
      ribbon.textContent = product.bonus;
      button.appendChild(ribbon);
    }

    const iconWrap = document.createElement('div');
    iconWrap.className = 'item-icon';
    if (product.icon_asset) {
      const iconImage = document.createElement('img');
      iconImage.src = product.icon_asset;
      iconImage.alt = product.name;
      iconImage.loading = 'lazy';
      iconWrap.appendChild(iconImage);
    } else {
      const icon = document.createElement('i');
      icon.className = product.icon_class || 'fa-solid fa-gem';
      iconWrap.appendChild(icon);
    }

    const contentWrap = document.createElement('div');
    contentWrap.className = 'item-content';

    const amount = document.createElement('h3');
    amount.className = 'item-amount';
    amount.textContent = product.name;
    amount.title = product.name;

    const lane = document.createElement('span');
    lane.className = 'item-lane';
    lane.textContent = descriptor.lane;

    const note = document.createElement('p');
    note.className = 'item-note';
    note.textContent = descriptor.body;
    note.title = descriptor.body;

    const grant = document.createElement('p');
    grant.className = 'item-grant';
    grant.textContent = getProductGrantSummary(product);

    const policy = document.createElement('p');
    policy.className = 'item-policy';
    policy.textContent = getProductPolicySummary(product);

    const price = document.createElement('div');
    price.className = 'item-price';
    price.textContent = formatCurrency(product.price);

    contentWrap.appendChild(lane);
    contentWrap.appendChild(amount);
    contentWrap.appendChild(note);
    contentWrap.appendChild(grant);
    contentWrap.appendChild(policy);
    contentWrap.appendChild(price);

    button.appendChild(iconWrap);
    button.appendChild(contentWrap);
    grid.appendChild(button);
  });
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
  const instantButton = document.getElementById('btnInstantPay');
  const canSubmit = Boolean(getCurrentUser() && getSelectedProduct() && state.uidStatus?.verified);
  button.disabled = !canSubmit || isLoading;
  if (instantButton) {
    instantButton.disabled = !canSubmit || isLoading;
  }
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
  syncAccountRailSignals();
}

function renderOrder(order, statusOverride) {
  const resolvedStatus =
    statusOverride || order.transaction_status || order.order_state || order.status;
  state.activeOrder = { ...order, status: resolvedStatus };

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

Object.assign(window, {
  getCurrentUser,
  getSelectedProduct,
  renderAccountState,
  renderProducts,
  updateSelectionSummary,
  updatePayButtonState,
  renderGameUidState,
  renderOrder,
});
