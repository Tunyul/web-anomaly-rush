function setFeedback(type, message) {
  const feedback = document.getElementById('dashboardFeedback');
  if (feedback) {
    feedback.textContent = message;
    feedback.className = `status-banner status-${type}`;
  }
}

function hydrateProfile() {
  const user = window.authSession?.getUser?.() || {};
  const username = user.username || 'Player';
  const avatarProfiles = [
    'assets/profile/profile_basic.png',
    'assets/profile/profile_explorer.png',
    'assets/profile/profile_astro_blue.png',
    'assets/profile/profile_premium.png',
    'assets/profile/profile_robot.png',
    'assets/profile/profile_pirate_v2.png',
  ];
  const avatarBorders = [
    'assets/profile/borders/border_neon_v2.png',
    'assets/profile/borders/border_gold_premium.png',
    'assets/profile/borders/border_cyber.png',
    'assets/profile/borders/border_shadow_v2.png',
  ];
  const stableIndex = Number(user.id || 0);

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  setText('welcomeName', username);
  setText('profileName', username);
  setText('profileId', user.id || '-');
  setText('profileRole', user.role || '-');

  const avatarImage = document.getElementById('dashboardAvatarImage');
  if (avatarImage) {
    avatarImage.src = avatarProfiles[stableIndex % avatarProfiles.length];
    avatarImage.alt = username;
  }

  const avatarBorder = document.getElementById('dashboardAvatarBorder');
  if (avatarBorder) {
    avatarBorder.src = avatarBorders[stableIndex % avatarBorders.length];
    avatarBorder.alt = '';
  }

  // Hydrate wallet balance
  const walletCoins = user.wallet?.coins || 0;
  const walletGems = user.wallet?.gems || 0;
  setText('walletCoinBalance', formatNumber(walletCoins));
  setText('walletGemBalance', formatNumber(walletGems));

  // Hydrate account status and membership badges
  const accountStatus = user.account_status || 'active';
  const membershipLevel = user.membership || 'basic';

  const statusBadge = document.getElementById('accountStatusBadge');
  if (statusBadge) {
    statusBadge.className = 'account-badge';
    const statusMap = {
      active: { class: 'account-badge-active', text: t('dashboard.status.active', 'Active') },
      suspended: {
        class: 'account-badge-premium',
        text: t('dashboard.status.suspended', 'Suspended'),
      },
      pending: { class: 'account-badge-basic', text: t('dashboard.status.pending', 'Pending') },
    };
    const statusInfo = statusMap[accountStatus] || statusMap.active;
    statusBadge.classList.add(statusInfo.class);
    statusBadge.textContent = statusInfo.text;
  }

  const membershipBadge = document.getElementById('membershipBadge');
  if (membershipBadge) {
    membershipBadge.className = 'account-badge';
    const membershipMap = {
      basic: { class: 'account-badge-basic', text: t('dashboard.membership.basic', 'Basic') },
      silver: { class: 'account-badge-silver', text: t('dashboard.membership.silver', 'Silver') },
      gold: { class: 'account-badge-gold', text: t('dashboard.membership.gold', 'Gold') },
      premium: {
        class: 'account-badge-premium',
        text: t('dashboard.membership.premium', 'Premium'),
      },
      vip: { class: 'account-badge-vip', text: t('dashboard.membership.vip', 'VIP') },
    };
    const membershipInfo = membershipMap[membershipLevel] || membershipMap.basic;
    membershipBadge.classList.add(membershipInfo.class);
    membershipBadge.textContent = membershipInfo.text;
  }
}

function hydrateAccountSummary() {
  const user = window.authSession?.getUser?.() || {};

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Member Since
  const createdAt = user.created_at;
  if (createdAt) {
    const date = new Date(createdAt);
    setText('memberSinceValue', formatDate(date.toISOString()));
  }

  // Last Login
  const lastLogin = user.last_login;
  if (lastLogin) {
    const date = new Date(lastLogin);
    setText('lastLoginValue', formatDate(date.toISOString()));
  } else {
    setText('lastLoginValue', t('dashboard.summary.never', 'Never'));
  }

  // Email Verified
  const emailVerified = user.email_verified || false;
  const verifiedBadge = document.getElementById('emailVerifiedValue');
  if (verifiedBadge) {
    verifiedBadge.textContent = emailVerified
      ? t('dashboard.summary.verified', 'Verified')
      : t('dashboard.summary.unverified', 'Unverified');
    verifiedBadge.style.color = emailVerified ? '#4caf50' : '#ffc107';
  }
}

function renderTransactions(transactions) {
  const list = document.getElementById('transactionList');
  if (!list) {
    return;
  }

  list.innerHTML = '';
  list.removeAttribute('aria-busy');

  if (!transactions.length) {
    const empty = document.createElement('li');
    empty.className = 'transaction-empty';
    empty.textContent = t('dashboard.history.empty', 'Belum ada transaksi.');
    list.appendChild(empty);
    return;
  }

  // Limit to 5 transactions for compact view
  const displayTransactions = transactions.slice(0, 5);

  displayTransactions.forEach((transaction, index) => {
    const item = document.createElement('li');
    item.style.animationDelay = `${index * 0.05}s`;
    item.classList.add('transaction-item-entrance');

    const link = document.createElement('a');
    link.className = 'order-card-link';
    link.href = `/orders/${encodeURIComponent(transaction.order_id)}`;
    link.setAttribute('aria-label', `Transaksi ${transaction.product_name || 'Top-up wallet'}`);

    const card = document.createElement('article');
    card.className = 'transaction-item';

    const left = document.createElement('div');
    left.className = 'transaction-main';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'transaction-icon';

    const icon = document.createElement('i');
    icon.className =
      transaction.grant_type === 'gems' ? 'fa-solid fa-diamond' : 'fa-solid fa-wallet';
    icon.setAttribute('aria-hidden', 'true');
    iconWrap.appendChild(icon);

    const meta = document.createElement('div');
    meta.className = 'transaction-meta';

    const title = document.createElement('h4');
    title.textContent =
      transaction.product_name || t('dashboard.history.default_title', 'Top-up wallet');

    const subtitle = document.createElement('span');
    subtitle.textContent = `${formatDate(transaction.created_at)} • ${String(
      transaction.payment_method || '-',
    ).toUpperCase()}`;

    const order = document.createElement('small');
    order.textContent = transaction.order_id;

    meta.appendChild(title);
    meta.appendChild(subtitle);
    meta.appendChild(order);

    left.appendChild(iconWrap);
    left.appendChild(meta);

    const right = document.createElement('div');
    right.className = 'transaction-side';

    const amount = document.createElement('strong');
    const displayGrantAmount =
      transaction.status === 'success'
        ? transaction.granted_amount
        : transaction.requested_grant_amount;
    amount.textContent =
      transaction.grant_type === 'gems'
        ? `+${formatNumber(displayGrantAmount || 0)} ${t('dashboard.stats.gems', 'Diamond')}`
        : formatCurrency(displayGrantAmount || transaction.amount, transaction.currency);

    const status = document.createElement('span');
    status.className = `status-chip status-chip-${transaction.status}`;
    status.textContent = formatStatus(transaction.status);

    right.appendChild(amount);
    right.appendChild(status);

    card.appendChild(left);
    card.appendChild(right);
    link.appendChild(card);
    item.appendChild(link);
    list.appendChild(item);
  });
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
  const status = latestUidStatus;
  const uidText = status?.game_uid || t('uid.not_linked', 'Belum tertaut');
  const statusText = getUidStatusText(status);

  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };

  // Update hero section UID display
  setText('uidDisplayValue', uidText);
  setText('uidStatusBadge', statusText);

  // Update badge class based on status
  const badge = document.getElementById('uidStatusBadge');
  if (badge) {
    badge.className = 'uid-badge';
    if (!status?.linked) {
      badge.classList.add('uid-badge-not-linked');
    } else if (status.verified) {
      badge.classList.add('uid-badge-verified');
    } else {
      badge.classList.add('uid-badge-pending');
    }
  }

  // Update sidebar UID display
  setText('uidValue', uidText);
  setText('uidStatusValue', statusText);

  const gameUidInput = document.getElementById('gameUidInput');
  if (gameUidInput) gameUidInput.value = status?.game_uid || '';

  const uidPlayerSummary = document.getElementById('uidPlayerSummary');
  if (uidPlayerSummary) {
    if (status?.player_summary) {
      uidPlayerSummary.textContent = `${status.player_summary.player_name} • Lv ${status.player_summary.level} • ${status.player_summary.region}`;
      uidPlayerSummary.classList.remove('hidden');
    } else {
      uidPlayerSummary.classList.add('hidden');
    }
  }

  const uidBanner = document.getElementById('uidBanner');
  const uidChallengeCard = document.getElementById('uidChallengeCard');
  const uidChallengeCode = document.getElementById('uidChallengeCode');
  const uidChallengeInstructions = document.getElementById('uidChallengeInstructions');

  if (uidBanner) {
    if (!status?.linked) {
      uidBanner.textContent = t('uid.link_required', 'Link Game UID dulu sebelum top-up dibuka.');
      uidBanner.className = 'status-banner status-warning';
      if (uidChallengeCard) uidChallengeCard.classList.add('hidden');
    } else if (!status.verified) {
      uidBanner.textContent = t(
        'uid.verification_required',
        'Selesaikan challenge lalu konfirmasi verifikasi agar top-up aktif.',
      );
      uidBanner.className = 'status-banner status-warning';
      if (uidChallengeCard) uidChallengeCard.classList.remove('hidden');
      if (uidChallengeCode) uidChallengeCode.textContent = status.challenge?.challenge_code || '-';
      if (uidChallengeInstructions) {
        uidChallengeInstructions.textContent =
          status.challenge?.instructions ||
          t('uid.challenge_help', 'Gunakan kode challenge ini lalu konfirmasi verifikasi.');
      }
    } else {
      uidBanner.textContent = t(
        'uid.verified_note',
        'Top-up akan diarahkan ke Game UID terverifikasi ini.',
      );
      uidBanner.className = 'status-banner status-success';
      if (uidChallengeCard) uidChallengeCard.classList.add('hidden');
    }

    uidBanner.classList.remove('hidden');
  }
}

function formatDate(value) {
  const locale = document.documentElement.lang === 'en' ? 'en-US' : 'id-ID';
  return new Date(value).toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function formatStatus(status) {
  const normalized = String(status || '').toLowerCase();

  if (normalized === 'success') {
    return t('dashboard.history.status.success', 'Berhasil');
  }

  if (normalized === 'pending') {
    return t('dashboard.history.status.pending', 'Pending');
  }

  if (normalized === 'failed') {
    return t('dashboard.history.status.failed', 'Gagal');
  }

  if (normalized === 'paid') {
    return t('dashboard.history.status.paid', 'Paid');
  }

  if (normalized === 'granting') {
    return t('dashboard.history.status.granting', 'Granting');
  }

  if (normalized === 'cancelled') {
    return t('dashboard.history.status.cancelled', 'Dibatalkan');
  }

  if (normalized === 'needs_manual_review') {
    return t('dashboard.history.status.needs_manual_review', 'Perlu review manual');
  }

  if (normalized === 'expired') {
    return t('dashboard.history.status.expired', 'Kedaluwarsa');
  }

  return normalized.toUpperCase();
}

Object.assign(window, {
  setFeedback,
  hydrateProfile,
  hydrateAccountSummary,
  renderTransactions,
  renderGameUidState,
});
