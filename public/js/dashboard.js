const API_URL = '/api/v1';
let latestTransactions = [];
let latestUidStatus = null;
let latestWallet = null;
const getCurrentUser = () => window.authSession.getUser();
const WORLD_ROTATION = ['Ridgefall Run', 'Mistwire Hollow', 'Portal Orchard'];
const PATROL_ROTATION = [
  'Wobbo Clack',
  'Nibnub Zap',
  'Glooper Thornjaw',
  'Murmur Coil',
  'Drumble Stack',
];

document.addEventListener('DOMContentLoaded', () => {
  initDashboard();
});

document.addEventListener('app:language-changed', () => {
  hydrateProfile();
  renderTransactions(latestTransactions);
  renderGameUidState();
  syncRunnerSignals();
});

window.loadTransactions = fetchTransactions;
window.logout = logout;

async function initDashboard() {
  const session = await window.authSession.requireSession('/dashboard');

  if (!session) {
    return;
  }

  bindActionEvents();
  bindUidEvents();
  hydrateProfile();
  fetchWallet();
  fetchGameUidStatus();
  fetchTransactions();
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

function formatCurrency(value) {
  return `Rp ${Number(value || 0).toLocaleString('id-ID')}`;
}

function formatNumber(value) {
  const locale = document.documentElement.lang === 'en' ? 'en-US' : 'id-ID';
  return Number(value || 0).toLocaleString(locale);
}

function setFeedback(type, message) {
  const feedback = document.getElementById('dashboardFeedback');
  feedback.textContent = message;
  feedback.className = `status-banner status-${type}`;
}

function bindActionEvents() {
  document.getElementById('logoutButton').addEventListener('click', logout);
  document.getElementById('refreshTransactionsButton').addEventListener('click', fetchTransactions);
}

function bindUidEvents() {
  document.getElementById('linkUidForm').addEventListener('submit', handleLinkUid);
  document.getElementById('verifyUidButton').addEventListener('click', handleVerifyUid);
}

function hydrateProfile() {
  const user = getCurrentUser() || {};
  const username = user.username || 'Petualang';
  document.getElementById('welcomeName').textContent = username;
  document.getElementById('profileName').textContent = username;
  document.getElementById('profileId').textContent = user.id || '-';
  document.getElementById('profileRole').textContent = user.role || '-';
  document.getElementById('heroUserId').textContent = user.id || '-';
  document.getElementById('dashboardAvatar').textContent = username.slice(0, 2).toUpperCase();
}

function setProgressFill(id, percent) {
  const target = document.getElementById(id);

  if (!target) {
    return;
  }

  target.style.width = `${Math.max(0, Math.min(100, percent))}%`;
}

function syncRunnerSignals() {
  const gems = Number(latestWallet?.gems || 0);
  const transactionCount = latestTransactions.length;
  const uidVerified = Boolean(latestUidStatus?.verified);
  const world = WORLD_ROTATION[(transactionCount + (uidVerified ? 1 : 0)) % WORLD_ROTATION.length];
  const patrol =
    PATROL_ROTATION[
      (transactionCount + Math.max(0, Math.floor(gems / 150))) % PATROL_ROTATION.length
    ];
  const missionTargets = Math.min(
    5,
    Math.max(1, 1 + (transactionCount % 4) + (uidVerified ? 1 : 0)),
  );
  const missionProgress = Math.min(92, 34 + transactionCount * 12 + (uidVerified ? 14 : 0));
  const rewardTier = Math.min(10, Math.max(1, Math.floor(gems / 120) + 1));
  const rewardProgress = Math.min(96, 22 + Math.floor(gems / 25) + transactionCount * 4);
  const warningProgress = uidVerified ? 76 : 34;

  document.getElementById('missionTargetsValue').textContent = `${missionTargets}/5`;
  document.getElementById('missionWorldValue').textContent = world;
  document.getElementById('missionProgressValue').textContent = `${missionProgress}%`;
  document.getElementById('missionCoinRouteValue').textContent = `${formatNumber(
    transactionCount * 180 + (uidVerified ? 320 : 140),
  )} coins`;
  document.getElementById('missionComboValue').textContent = uidVerified
    ? t('dashboard.signals.mission.combo_value_ready', 'Melee + projectile ready')
    : t('dashboard.signals.mission.combo_value_pending', 'UID gate pending');

  document.getElementById('rewardTierValue').textContent = `${rewardTier}/10`;
  document.getElementById('rewardDiamondValue').textContent = formatNumber(gems);
  document.getElementById('rewardProgressValue').textContent = `${rewardProgress}%`;

  document.getElementById('warningWorldValue').textContent = world;
  document.getElementById('warningPatrolValue').textContent = patrol;
  document.getElementById('warningBossGateValue').textContent = uidVerified
    ? t('dashboard.signals.warning.boss_gate_value_tracked', 'Checkpoint gate tracked')
    : t('dashboard.signals.warning.boss_gate_value_pending', 'UID gate pending');
  document.getElementById('warningSignalValue').textContent = uidVerified
    ? t('dashboard.signals.warning.signal_value_ready', 'Portal crack detected')
    : t('dashboard.signals.warning.signal_value_pending', 'Verification lock');

  setProgressFill('missionProgressFill', missionProgress);
  setProgressFill('rewardProgressFill', rewardProgress);
  setProgressFill('warningProgressFill', warningProgress);
}

async function fetchGameUidStatus() {
  try {
    latestUidStatus = await window.gameUidApi.fetchStatus();
    renderGameUidState();
    syncRunnerSignals();
  } catch (error) {
    console.error(error);
    setFeedback('warning', t('uid.status_failed', 'Gagal memuat status Game UID.'));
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
      setFeedback('warning', t('dashboard.feedback.wallet_failed', 'Gagal memuat wallet.'));
      return;
    }

    const wallet = await response.json();
    latestWallet = wallet;
    document.getElementById('balanceDisplay').textContent = formatCurrency(wallet.balance);
    document.getElementById('gemsDisplay').textContent = formatNumber(wallet.gems || 0);
    syncRunnerSignals();
  } catch (error) {
    console.error(error);
    latestWallet = null;
    syncRunnerSignals();
    setFeedback('warning', t('dashboard.feedback.wallet_failed', 'Gagal memuat wallet.'));
  }
}

async function fetchTransactions() {
  const list = document.getElementById('transactionList');
  list.innerHTML = '';

  const loading = document.createElement('li');
  loading.className = 'transaction-empty';
  loading.textContent = t('dashboard.history.loading', 'Memuat transaksi...');
  list.appendChild(loading);

  try {
    const response = await window.authSession.fetchWithAuth(`${API_URL}/users/transactions`);

    if (response.status === 401 || response.status === 403) {
      logout();
      return;
    }

    if (!response.ok) {
      throw new Error('Failed to fetch transactions');
    }

    latestTransactions = await response.json();
    renderTransactions(latestTransactions);
    syncRunnerSignals();
  } catch (error) {
    console.error(error);
    latestTransactions = [];
    list.innerHTML = '';

    const failure = document.createElement('li');
    failure.className = 'transaction-empty';
    failure.textContent = t('dashboard.history.error', 'Riwayat transaksi gagal dimuat.');
    list.appendChild(failure);

    setFeedback('warning', t('dashboard.history.error', 'Riwayat transaksi gagal dimuat.'));
    syncRunnerSignals();
  }
}

function renderTransactions(transactions) {
  const list = document.getElementById('transactionList');
  list.innerHTML = '';

  if (!transactions.length) {
    const empty = document.createElement('li');
    empty.className = 'transaction-empty';
    empty.textContent = t('dashboard.history.empty', 'Belum ada transaksi.');
    list.appendChild(empty);
    return;
  }

  transactions.forEach((transaction) => {
    const item = document.createElement('li');
    item.className = 'transaction-item';

    const left = document.createElement('div');
    left.className = 'transaction-main';

    const iconWrap = document.createElement('div');
    iconWrap.className = 'transaction-icon';

    const icon = document.createElement('i');
    icon.className = transaction.grant_type === 'gems' ? 'fa-solid fa-gem' : 'fa-solid fa-wallet';
    iconWrap.appendChild(icon);

    const meta = document.createElement('div');
    meta.className = 'transaction-meta';

    const title = document.createElement('strong');
    title.textContent =
      transaction.product_name || t('dashboard.history.default_title', 'Top-up wallet');

    const subtitle = document.createElement('span');
    subtitle.textContent = `${formatDate(transaction.created_at)} • ${String(transaction.payment_method || '-').toUpperCase()}`;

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
        ? `+${Number(displayGrantAmount || 0).toLocaleString('id-ID')} ${t('dashboard.stats.gems', 'Permata')}`
        : formatCurrency(displayGrantAmount || transaction.amount);

    const status = document.createElement('span');
    status.className = `status-chip status-chip-${transaction.status}`;
    status.textContent = formatStatus(transaction.status);

    right.appendChild(amount);
    right.appendChild(status);

    item.appendChild(left);
    item.appendChild(right);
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
  const uidValue = document.getElementById('uidValue');
  const uidStatusValue = document.getElementById('uidStatusValue');
  const uidPlayerSummary = document.getElementById('uidPlayerSummary');
  const uidBanner = document.getElementById('uidBanner');
  const uidChallengeCard = document.getElementById('uidChallengeCard');
  const uidChallengeCode = document.getElementById('uidChallengeCode');
  const uidChallengeInstructions = document.getElementById('uidChallengeInstructions');
  const gameUidInput = document.getElementById('gameUidInput');
  const status = latestUidStatus;

  uidValue.textContent = status?.game_uid || t('uid.not_linked', 'Belum tertaut');
  uidStatusValue.textContent = getUidStatusText(status);
  document.getElementById('heroUidValue').textContent =
    status?.game_uid || t('uid.not_linked', 'Belum tertaut');
  document.getElementById('heroUidStatus').textContent = getUidStatusText(status);
  gameUidInput.value = status?.game_uid || '';

  if (status?.player_summary) {
    uidPlayerSummary.textContent = `${status.player_summary.player_name} • Lv ${status.player_summary.level} • ${status.player_summary.region}`;
    uidPlayerSummary.classList.remove('hidden');
  } else {
    uidPlayerSummary.classList.add('hidden');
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
  syncRunnerSignals();
}

async function handleLinkUid(event) {
  event.preventDefault();

  const nextGameUid = document.getElementById('gameUidInput').value.trim();

  if (!nextGameUid) {
    setFeedback('warning', t('uid.input_required', 'Game UID wajib diisi.'));
    return;
  }

  try {
    latestUidStatus = await window.gameUidApi.link(nextGameUid);
    renderGameUidState();
    setFeedback(
      'success',
      t(
        'uid.link_success',
        'Game UID berhasil ditautkan. Selesaikan challenge lalu konfirmasi verifikasi.',
      ),
    );
  } catch (error) {
    console.error(error);

    if (error.status === 401) {
      logout();
      return;
    }

    setFeedback('error', error.message || t('uid.link_failed', 'Gagal menautkan Game UID.'));
  }
}

async function handleVerifyUid() {
  const challengeToken = latestUidStatus?.challenge?.challenge_token;

  if (!challengeToken) {
    setFeedback(
      'warning',
      t('uid.challenge_missing', 'Mulai link Game UID dulu sebelum verifikasi.'),
    );
    return;
  }

  try {
    latestUidStatus = await window.gameUidApi.verify(challengeToken);
    renderGameUidState();
    setFeedback('success', t('uid.verify_success', 'Game UID berhasil diverifikasi.'));
  } catch (error) {
    console.error(error);

    if (error.status === 401) {
      logout();
      return;
    }

    setFeedback('error', error.message || t('uid.verify_failed', 'Verifikasi Game UID gagal.'));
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

function logout() {
  window.authSession.logout('/login?redirect=/dashboard');
}
