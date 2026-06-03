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
  const resolvedState = getResolvedState();
  if (!resolvedState?.selectedProduct || !resolvedState?.products) {
    return null;
  }
  return resolvedState.products.find((p) => p.id === resolvedState.selectedProduct) || null;
}

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) {
    element.textContent = value;
  }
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

function getResolvedState() {
  return window.state || state;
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

  const status = getResolvedState().uidStatus;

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

function getAccountNavigationAction() {
  const user = getCurrentUser();

  if (!user) {
    return { type: 'login', label: 'Masuk', href: '/login?redirect=%2Ftopup' };
  }

  const uidStatus = getResolvedState().uidStatus;

  if (!uidStatus || !uidStatus.linked) {
    return { type: 'link_uid', label: 'Verifikasi UID', action: 'scrollToUid' };
  }

  if (!uidStatus.verified) {
    return { type: 'verify_uid', label: 'Lanjutkan Verifikasi', action: 'scrollToUid' };
  }

  return { type: 'dashboard', label: 'Dashboard', href: '/dashboard' };
}

function getButtonTooltip(type) {
  const tooltips = {
    login: 'Login ke akun Anda',
    link_uid: 'Verifikasi UID game Anda',
    verify_uid: 'Selesaikan verifikasi UID',
    dashboard: 'Buka halaman manajemen akun lengkap',
  };
  return tooltips[type] || '';
}

function updateDashboardButton() {
  const dashboardBtn = document.getElementById('dashboardNavBtn');
  if (!dashboardBtn) return;

  const action = getAccountNavigationAction();
  dashboardBtn.textContent = action.label;
  dashboardBtn.setAttribute('title', getButtonTooltip(action.type));

  dashboardBtn.className = 'section-header-link btn-dashboard-nav';

  switch (action.type) {
    case 'login':
      dashboardBtn.classList.add('btn-dashboard-nav--login');
      break;
    case 'link_uid':
    case 'verify_uid':
      dashboardBtn.classList.add('btn-dashboard-nav--verify');
      break;
    default:
      dashboardBtn.classList.add('btn-dashboard-nav--dashboard');
  }
}

function executeAccountAction() {
  const action = getAccountNavigationAction();

  if (action.href) {
    window.location.href = action.href;
    return;
  }

  if (action.action === 'scrollToUid') {
    const uidPanel = document.getElementById('uidPanel');
    if (uidPanel) {
      uidPanel.classList.remove('hidden');
      uidPanel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      uidPanel.classList.add('highlight-panel');
      setTimeout(() => uidPanel.classList.remove('highlight-panel'), 2000);
    }
  }
}

function renderAccountState() {
  const user = getCurrentUser();
  const signedIn = document.getElementById('accountSignedIn');
  const signedOut = document.getElementById('accountSignedOut');
  const uidPanel = document.getElementById('uidPanel');
  const accountUsername = document.getElementById('accountUsername');
  const accountSessionBadge = document.getElementById('accountSessionBadge');
  const accountUidBadge = document.getElementById('accountUidBadge');
  const accountAvatar = document.getElementById('accountAvatar');

  if (user) {
    if (signedIn) signedIn.classList.remove('hidden');
    if (signedOut) signedOut.classList.add('hidden');
    if (uidPanel) uidPanel.classList.remove('hidden');
    if (accountUsername) accountUsername.textContent = user.username || '-';
    if (accountAvatar) accountAvatar.classList.remove('hidden');

    hydrateAccountAvatar(user);
    if (accountSessionBadge) accountSessionBadge.className = 'account-session';
    if (accountUidBadge) accountUidBadge.className = 'account-uid';
    syncAccountRailSignals();
  } else {
    if (signedIn) signedIn.classList.add('hidden');
    if (signedOut) signedOut.classList.remove('hidden');
    if (uidPanel) uidPanel.classList.add('hidden');
    if (accountAvatar) accountAvatar.classList.add('hidden');

    if (accountSessionBadge) {
      accountSessionBadge.textContent = 'Belum login';
      accountSessionBadge.className = 'account-session';
    }
    if (accountUidBadge) {
      accountUidBadge.textContent = 'Checkout terkunci';
      accountUidBadge.className = 'account-uid';
    }
  }
}

function renderProducts() {
  const grid = document.getElementById('productsGrid');
  if (!grid) return;
  grid.innerHTML = '';

  const resolvedState = getResolvedState();

  if (!resolvedState.products.length) {
    grid.innerHTML =
      '<div class="transaction-empty">Loading produk... Refresh halaman jika muncul ini.</div>';
    return;
  }

  resolvedState.products.forEach((product, index) => {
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

    if (product.badge || product.bonus) {
      const badgeEl = document.createElement('span');
      badgeEl.className = `product-badge ${product.badge ? 'badge-' + product.badge.toLowerCase() : ''}`;
      badgeEl.textContent = product.badge || product.bonus;
      button.appendChild(badgeEl);
    }

    const isPromo = product.promo || (product.badge && product.badge !== '');
    if (isPromo) {
      button.dataset.hasPromo = 'true';
    } else {
      button.dataset.hasPromo = 'false';
    }

    button.dataset.category = product.category || '';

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

  const tabsContainer = document.getElementById('productsTabs');
  if (tabsContainer) {
    tabsContainer.querySelectorAll('.products-tab').forEach((tab) => {
      tab.addEventListener('click', handleTabClick);
    });
  }

  applyTabFilter();
}

function applyTabFilter() {
  const resolvedState = getResolvedState();
  const activeFilter = resolvedState.activeTabFilter || 'all';
  const cards = document.querySelectorAll('.item-card');

  cards.forEach((card) => {
    if (activeFilter === 'all') {
      card.classList.remove('hidden-filter');
      return;
    }

    let shouldShow = false;
    const category = card.dataset.category || '';
    const hasPromo = card.dataset.hasPromo === 'true';

    if (activeFilter === 'gems' && category === 'gems') {
      shouldShow = true;
    } else if (activeFilter === 'bundle' && category === 'bundle') {
      shouldShow = true;
    } else if (activeFilter === 'promo') {
      shouldShow = hasPromo;
    }

    card.classList.toggle('hidden-filter', !shouldShow);
  });
}

function handleTabClick(event) {
  const tab = event.currentTarget;
  const filter = tab.dataset.filter;
  const resolvedState = getResolvedState();

  if (filter === resolvedState.activeTabFilter) return;

  resolvedState.activeTabFilter = filter;

  document.querySelectorAll('.products-tab').forEach((t) => {
    t.classList.remove('active');
    t.setAttribute('aria-selected', 'false');
  });

  tab.classList.add('active');
  tab.setAttribute('aria-selected', 'true');

  applyTabFilter();
}

function updateSelectionSummary() {
  const resolvedState = getResolvedState();
  const product = getSelectedProduct();

  setText('selectedPackage', product ? product.name : '-');
  setText('selectedPackageSidebar', product ? product.name : '-');

  // Get payment label with visual indicator
  const paymentLabel = getPaymentLabel(resolvedState.selectedPayment);
  const selectedPaymentText = document.getElementById('selectedPayment');
  const selectedPaymentSidebarText = document.getElementById('selectedPaymentSidebar');

  setText('selectedPayment', paymentLabel);
  setText('selectedPaymentSidebar', paymentLabel);

  // Add checkmark indicator to show which payment is currently active
  if (selectedPaymentText) {
    // Remove any existing indicator span
    const existingIndicator = selectedPaymentText.querySelector('.payment-active-indicator');
    if (!existingIndicator) {
      const indicator = document.createElement('span');
      indicator.className = 'payment-active-indicator';
      indicator.innerHTML = ' &#10003;';
      indicator.style.color = '#FFCC00';
      indicator.style.marginLeft = '4px';
      selectedPaymentText.appendChild(indicator);
    }
  }

  if (selectedPaymentSidebarText) {
    const existingIndicator = selectedPaymentSidebarText.querySelector('.payment-active-indicator');
    if (!existingIndicator) {
      const indicator = document.createElement('span');
      indicator.className = 'payment-active-indicator';
      indicator.innerHTML = ' &#10003;';
      indicator.style.color = '#FFCC00';
      indicator.style.marginLeft = '4px';
      selectedPaymentSidebarText.appendChild(indicator);
    }
  }

  setText(
    'selectedTotal',
    product ? formatCurrency(product.price, product.currency || 'IDR') : formatCurrency(0),
  );
  setText(
    'selectedTotalSidebar',
    product ? formatCurrency(product.price, product.currency || 'IDR') : formatCurrency(0),
  );
}

function updatePayButtonState(isLoading = false) {
  const resolvedState = getResolvedState();
  const button = document.getElementById('btnPay');
  const sidebarButton = document.getElementById('btnPaySidebar');
  const hasUser = Boolean(getCurrentUser());
  const hasProduct = Boolean(getSelectedProduct());
  const hasVerifiedUid = Boolean(resolvedState.uidStatus?.verified);
  const canSubmit = Boolean(hasUser && hasProduct && hasVerifiedUid);

  // Update main button
  if (button) {
    button.disabled = !canSubmit || isLoading;
    const icon = button.querySelector('i');
    const label = button.querySelector('span');

    if (icon) {
      icon.className = canSubmit ? 'fa-solid fa-bolt' : 'fa-solid fa-lock';
    }

    if (label) {
      if (isLoading) {
        label.textContent = 'Membuat Order...';
      } else if (!hasUser) {
        label.textContent = 'Login Diperlukan';
      } else if (!hasVerifiedUid) {
        label.textContent = 'Verifikasi UID';
      } else if (!hasProduct) {
        label.textContent = 'Pilih Produk';
      } else {
        label.textContent = 'Buat Order';
      }
    }
  }

  // Update sidebar button (same logic, same state)
  if (sidebarButton) {
    sidebarButton.disabled = !canSubmit || isLoading;
    const sIcon = sidebarButton.querySelector('i');
    const sLabel = sidebarButton.querySelector('span');

    if (sIcon) {
      sIcon.className = canSubmit ? 'fa-solid fa-bolt' : 'fa-solid fa-lock';
    }

    if (sLabel) {
      if (isLoading) {
        sLabel.textContent = 'Membuat Order...';
      } else if (!hasUser) {
        sLabel.textContent = 'Login Diperlukan';
      } else if (!hasVerifiedUid) {
        sLabel.textContent = 'Verifikasi UID';
      } else if (!hasProduct) {
        sLabel.textContent = 'Pilih Produk';
      } else {
        sLabel.textContent = 'Buat Order';
      }
    }
  }
}

function renderGameUidState() {
  const resolvedState = getResolvedState();
  const user = getCurrentUser();
  const status = resolvedState.uidStatus;
  const _uidValue = document.getElementById('uidValue');
  const _uidStatusValue = document.getElementById('uidStatusValue');
  const uidPlayerSummary = document.getElementById('uidPlayerSummary');
  const uidBanner = document.getElementById('uidBanner');
  const uidChallengeCard = document.getElementById('uidChallengeCard');
  const uidChallengeCode = document.getElementById('uidChallengeCode');
  const uidChallengeInstructions = document.getElementById('uidChallengeInstructions');
  const gameUidInput = document.getElementById('gameUidInput');

  setText('uidValue', status?.game_uid || t('uid.not_linked', 'Belum tertaut'));
  setText('uidStatusValue', getUidStatusText(status));
  if (gameUidInput) gameUidInput.value = status?.game_uid || '';

  if (status?.player_summary) {
    const summary = status.player_summary;
    if (uidPlayerSummary) {
      uidPlayerSummary.textContent = `${summary.player_name} • Lv ${summary.level} • ${summary.region}`;
      uidPlayerSummary.classList.remove('hidden');
    }
    setText('accountHeroName', summary.player_name || user?.username || '-');
  } else {
    if (uidPlayerSummary) uidPlayerSummary.classList.add('hidden');
    setText('accountHeroName', user?.username || '-');
  }

  if (!status?.linked) {
    if (uidBanner) {
      uidBanner.textContent = t('uid.link_required', 'Link Game UID dulu sebelum top-up dibuka.');
      uidBanner.className = 'status-banner status-warning';
    }
    if (uidChallengeCard) uidChallengeCard.classList.add('hidden');
  } else if (!status.verified) {
    if (uidBanner) {
      uidBanner.textContent = t(
        'uid.verification_required',
        'Selesaikan challenge lalu konfirmasi verifikasi agar top-up aktif.',
      );
      uidBanner.className = 'status-banner status-warning';
    }
    if (uidChallengeCard) uidChallengeCard.classList.remove('hidden');
    if (uidChallengeCode) uidChallengeCode.textContent = status.challenge?.challenge_code || '-';
    if (uidChallengeInstructions) {
      uidChallengeInstructions.textContent =
        status.challenge?.instructions ||
        t('uid.challenge_help', 'Gunakan kode challenge ini lalu konfirmasi verifikasi.');
    }
  } else {
    if (uidBanner) {
      uidBanner.textContent = t(
        'uid.verified_note',
        'Top-up akan diarahkan ke Game UID terverifikasi ini.',
      );
      uidBanner.className = 'status-banner status-success';
    }
    if (uidChallengeCard) uidChallengeCard.classList.add('hidden');
  }

  if (uidBanner) uidBanner.classList.remove('hidden');
  syncAccountRailSignals();
}

function renderOrder(order, statusOverride) {
  const resolvedState = getResolvedState();
  const resolvedStatus =
    statusOverride || order.transaction_status || order.order_state || order.status;
  resolvedState.activeOrder = { ...order, status: resolvedStatus };

  const orderCard = document.getElementById('orderStatusCard');
  if (orderCard) {
    orderCard.classList.remove('hidden');
    orderCard.dataset.status = String(resolvedStatus || '').toLowerCase();
  }
  setText('orderIdValue', resolvedState.activeOrder.order_id);
  setText('orderStatusValue', String(resolvedState.activeOrder.status).toUpperCase());
  setText(
    'orderAmountValue',
    formatCurrency(resolvedState.activeOrder.amount, resolvedState.activeOrder.currency || 'IDR'),
  );

  const paymentLink = document.getElementById('paymentLink');
  const hasPaymentUrl = Boolean(resolvedState.activeOrder.payment_url);
  if (paymentLink) {
    paymentLink.href = hasPaymentUrl ? resolvedState.activeOrder.payment_url : '#';
    paymentLink.classList.toggle('hidden', !hasPaymentUrl);
  }

  const simulateButton = document.getElementById('simulateButton');
  const canSimulate = isLocalDevelopmentHost(window.location.hostname);
  if (simulateButton) {
    simulateButton.classList.toggle('hidden', !canSimulate || !resolvedState.activeOrder.mock_mode);
  }
}

function selectPayment(method) {
  if (!method) {
    return;
  }

  getResolvedState().selectedPayment = method;

  // Sync all payment display elements together
  const paymentOptions = document.querySelectorAll('.payment-option, .payment-method-full');
  const sidebarOptions = document.querySelectorAll('.sidebar-payment-option');

  // Update main payment options and full-width methods
  paymentOptions.forEach((opt) => {
    const isSelected = opt.dataset.method === method;
    opt.classList.toggle('selected', isSelected);
    opt.classList.toggle('payment-method-full--active', isSelected);
    opt.setAttribute('aria-checked', isSelected ? 'true' : 'false');

    // Add visual feedback animation
    if (isSelected) {
      opt.style.transition = 'background-color 0.2s ease';
    }
  });

  // Update sidebar payment options
  sidebarOptions.forEach((opt) => {
    const isSelected = opt.dataset.method === method;
    opt.classList.toggle('selected', isSelected);
    opt.setAttribute('aria-checked', isSelected ? 'true' : 'false');

    // Add visual feedback animation
    if (isSelected) {
      opt.style.transition = 'background-color 0.2s ease';
    }
  });

  updateSelectionSummary();
  updatePayButtonState();
}

function renderOrderStatus(order) {
  const orderCard = document.getElementById('orderStatusCard');
  const orderIdValue = document.getElementById('orderIdValue');
  const orderStatusValue = document.getElementById('orderStatusValue');
  const orderAmountValue = document.getElementById('orderAmountValue');
  const paymentLink = document.getElementById('paymentLink');
  const simulateButton = document.getElementById('simulateButton');

  if (order) {
    const resolvedStatus = (
      order.transaction_status ||
      order.order_state ||
      order.status ||
      '-'
    ).toUpperCase();

    if (orderCard) {
      orderCard.classList.remove('hidden');
      orderCard.dataset.status = resolvedStatus.toLowerCase();
    }
    if (orderIdValue) orderIdValue.textContent = order.order_id || '-';
    if (orderStatusValue) orderStatusValue.textContent = resolvedStatus;
    if (orderAmountValue)
      orderAmountValue.textContent = formatCurrency(order.amount, order.currency || 'IDR');

    if (paymentLink && order.payment_url) {
      paymentLink.href = order.payment_url;
      paymentLink.classList.remove('hidden');
    } else if (paymentLink) {
      paymentLink.href = '#';
      paymentLink.classList.add('hidden');
    }

    if (simulateButton && isLocalDevelopmentHost(window.location.hostname) && order.mock_mode) {
      simulateButton.classList.remove('hidden');
    } else if (simulateButton) {
      simulateButton.classList.add('hidden');
    }
  } else {
    if (orderCard) {
      orderCard.classList.add('hidden');
      orderCard.dataset.status = '';
    }
    if (orderIdValue) orderIdValue.textContent = '-';
    if (orderStatusValue) orderStatusValue.textContent = '-';
    if (orderAmountValue) orderAmountValue.textContent = '-';
    if (paymentLink) paymentLink.classList.add('hidden');
    if (simulateButton) simulateButton.classList.add('hidden');
  }
}

function openLogin() {
  const currentPath = window.location.pathname;
  window.location.href = `/login?redirect=${encodeURIComponent(currentPath)}`;
}

Object.assign(window, {
  getCurrentUser,
  getSelectedProduct,
  renderAccountState,
  setText,
  renderProducts,
  updateSelectionSummary,
  updatePayButtonState,
  renderGameUidState,
  renderOrder,
  selectPayment,
  renderOrderStatus,
  executeAccountAction,
  updateDashboardButton,
  getAccountNavigationAction,
  openLogin,
});

/* === EVENT BANNER CAROUSEL (ATM: SEAGM + Eggy Party) === */
let bannerSlideInterval = null;
let currentBannerSlide = 0;
const TOTAL_BANNER_SLIDES = 3;

function initBannerCarousel() {
  const carousel = document.getElementById('eventBannerCarousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.event-banner-slide');
  const dots = carousel.querySelectorAll('.event-banner-dot');

  slides.forEach((slide, index) => {
    slide.style.display = index === 0 ? 'flex' : 'none';
  });

  dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      goToBannerSlide(index);
      resetBannerInterval();
    });
  });

  const ctaBtn = document.getElementById('btnEventBannerCta');
  if (ctaBtn) {
    ctaBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const tabsContainer = document.getElementById('productsTabs');
      if (tabsContainer) {
        const allTab = tabsContainer.querySelector('[data-filter="all"]');
        if (allTab) {
          allTab.click();
          window.scrollTo({
            top: document.getElementById('productsGrid').offsetTop - 100,
            behavior: 'smooth',
          });
        }
      }
    });
  }

  bannerSlideInterval = setInterval(() => {
    currentBannerSlide = (currentBannerSlide + 1) % TOTAL_BANNER_SLIDES;
    goToBannerSlide(currentBannerSlide);
  }, 5000);
}

function goToBannerSlide(index) {
  const carousel = document.getElementById('eventBannerCarousel');
  if (!carousel) return;

  const slides = carousel.querySelectorAll('.event-banner-slide');
  const dots = carousel.querySelectorAll('.event-banner-dot');

  slides.forEach((slide, i) => {
    slide.style.display = i === index ? 'flex' : 'none';
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  currentBannerSlide = index;
}

function resetBannerInterval() {
  if (bannerSlideInterval) {
    clearInterval(bannerSlideInterval);
  }
  bannerSlideInterval = setInterval(() => {
    currentBannerSlide = (currentBannerSlide + 1) % TOTAL_BANNER_SLIDES;
    goToBannerSlide(currentBannerSlide);
  }, 5000);
}

if (typeof window.addEventListener !== 'undefined') {
  window.addEventListener('load', () => {
    setTimeout(initBannerCarousel, 100);
  });
}

Object.assign(window, {
  initBannerCarousel,
  goToBannerSlide,
});

/* === QUICK PAYMENT NAVIGATION BAR (ATM: Inline Payment Nav) === */
let paymentNavSticky = false;

function initPaymentNavBar() {
  const navBar = document.getElementById('paymentNavBar');
  if (!navBar) return;

  const options = navBar.querySelectorAll('.payment-nav-option');
  const footerCurrent = document.getElementById('paymentNavBarCurrent');
  const toggleBtn = navBar.querySelector('.payment-nav-toggle');

  options.forEach((opt) => {
    opt.addEventListener('click', () => {
      const method = opt.dataset.method;
      state.selectedPayment = method;

      options.forEach((o) => {
        const isSelected = o.dataset.method === method;
        o.classList.toggle('selected', isSelected);
        o.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      });

      document.querySelectorAll('.payment-option, .payment-method-full').forEach((el) => {
        const isSelected = el.dataset.method === method;
        el.classList.toggle('selected', isSelected);
        el.classList.toggle('payment-method-full--active', isSelected);
        el.setAttribute('aria-checked', isSelected ? 'true' : 'false');
      });

      updateSelectionSummary();
      updatePayButtonState();

      if (footerCurrent) {
        const methodName = opt.querySelector('.payment-nav-name')?.textContent || method;
        footerCurrent.textContent = `${methodName} dipilih`;
      }
    });
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      navBar.closest('.payment-nav-bar-section').classList.toggle('payment-nav-expanded');
      const icon = toggleBtn.querySelector('i');
      if (icon) {
        icon.classList.toggle('fa-chevron-down');
        icon.classList.toggle('fa-chevron-up');
      }
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      const section3 = document.querySelector('.topup-section-3');
      if (!section3 || !navBar) return;

      const sectionRect = section3.getBoundingClientRect();

      if (sectionRect.top < 0 && !paymentNavSticky) {
        paymentNavSticky = true;
        navBar.closest('.payment-nav-bar-section').classList.add('sticky-active');
      } else if (sectionRect.top >= 0 && paymentNavSticky) {
        paymentNavSticky = false;
        navBar.closest('.payment-nav-bar-section').classList.remove('sticky-active');
      }
    },
    { passive: true },
  );
}

if (typeof window.addEventListener !== 'undefined') {
  window.addEventListener('load', () => {
    setTimeout(initPaymentNavBar, 200);
  });
}

Object.assign(window, {
  initPaymentNavBar,
});

/* === SIDEBAR PAYMENT STICKY CARD (ATMPayment) === */
function initSidebarPaymentCard() {
  const sidebarCard = document.getElementById('sidebarPaymentCard');
  if (!sidebarCard) return;

  const sidebarParent = sidebarCard.closest('.topup-sidebar-sticky');
  const productsGrid = document.getElementById('productsGrid');
  if (!productsGrid || !sidebarParent) return;

  const options = sidebarCard.querySelectorAll('.sidebar-payment-option');
  let stickyActive = false;
  let ticking = false;

  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        const gridRect = productsGrid.getBoundingClientRect();
        const viewportHeight = window.innerHeight;

        // Trigger sticky when grid starts going off screen (slightly earlier for smoother UX)
        const shouldStick = gridRect.top < viewportHeight * 0.1;
        const shouldUnstick = gridRect.top >= 0;

        if (shouldStick && !stickyActive) {
          stickyActive = true;
          sidebarParent.classList.add('sticky-active');
        } else if (shouldUnstick && stickyActive) {
          stickyActive = false;
          sidebarParent.classList.remove('sticky-active');
        }

        ticking = false;
      });
      ticking = true;
    }
  }

  options.forEach((opt) => {
    opt.addEventListener('click', (event) => {
      event.preventDefault();
      const method = opt.dataset.method;
      selectPayment(method);
    });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
}

// =============================================
// CONTACT SECTION SCROLL ANIMATION
// =============================================
function initContactSectionAnimation() {
  const contactSection = document.getElementById('contactSection');
  if (!contactSection) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.15,
  };

  const animationObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
        animationObserver.unobserve(entry.target);
      }
    });
  }, observerOptions);

  animationObserver.observe(contactSection);
}

if (typeof window.addEventListener !== 'undefined') {
  window.addEventListener('load', () => {
    setTimeout(initSidebarPaymentCard, 300);
    initContactSectionAnimation();
  });
}

Object.assign(window, {
  initSidebarPaymentCard,
});
