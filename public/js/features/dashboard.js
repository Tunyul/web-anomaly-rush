const API_URL = '/api/v1';
let latestTransactions = [];
let latestUidStatus = null;
let promoTimerInterval = null;

document.addEventListener('DOMContentLoaded', () => {
  initDashboard();
  initPromoTimer();
});

document.addEventListener('app:language-changed', () => {
  if (!window.authSession?.getUser?.()) {
    return;
  }

  hydrateProfile();
  hydrateAccountSummary();
  renderTransactions(latestTransactions);
  renderGameUidState();
});

window.loadTransactions = fetchTransactions;
window.logout = logout;

function initPromoTimer() {
  const promoTimerEl = document.querySelector('.promo-timer');
  if (!promoTimerEl) return;

  const STORAGE_KEY = 'promo_expiry';
  const DEFAULT_EXPIRY = Date.now() + (2 * 3600 + 45 * 60 + 12) * 1000;
  const expiryTime = parseInt(localStorage.getItem(STORAGE_KEY), 10) || DEFAULT_EXPIRY;

  let totalSeconds = Math.max(0, Math.floor((expiryTime - Date.now()) / 1000));

  if (totalSeconds <= 0) {
    localStorage.setItem(STORAGE_KEY, String(DEFAULT_EXPIRY));
    totalSeconds = Math.floor((DEFAULT_EXPIRY - Date.now()) / 1000);
  }

  const updateTimer = () => {
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;
    promoTimerEl.textContent = `${hours}h ${minutes}m ${seconds}s`;

    if (totalSeconds <= 0) {
      clearInterval(promoTimerInterval);
      promoTimerEl.textContent = 'Expired';
    }
  };

  updateTimer();
  promoTimerInterval = setInterval(() => {
    totalSeconds--;
    updateTimer();
  }, 1000);
}

function renderStats(transactions) {
  const totalTransactions = transactions.filter((t) => t.status === 'success').length;
  const totalSpent = transactions.reduce((sum, t) => sum + (t.amount || 0), 0);
  const lastTopUp = transactions.length > 0 ? transactions[0].created_at : '-';

  const totalTransactionsEl = document.getElementById('totalTransactions');
  if (totalTransactionsEl) {
    totalTransactionsEl.textContent = totalTransactions;
    totalTransactionsEl.style.transform = 'scale(1.05)';
    setTimeout(() => {
      totalTransactionsEl.style.transform = 'scale(1)';
    }, 200);
  }

  const totalSpentEl = document.getElementById('totalSpent');
  if (totalSpentEl) {
    totalSpentEl.textContent = `Rp ${formatNumber(totalSpent)}`;
    totalSpentEl.style.transform = 'scale(1.05)';
    setTimeout(() => {
      totalSpentEl.style.transform = 'scale(1)';
    }, 200);
  }

  const lastTopUpEl = document.getElementById('lastTopUp');
  if (lastTopUpEl) {
    const date = new Date(lastTopUp);
    if (isNaN(date.getTime())) {
      lastTopUpEl.textContent = '-';
    } else {
      lastTopUpEl.textContent = formatDate(date.toISOString());
      lastTopUpEl.style.transform = 'scale(1.05)';
      setTimeout(() => {
        lastTopUpEl.style.transform = 'scale(1)';
      }, 200);
    }
  }
}

async function fetchDashboardData() {
  try {
    const token = window.authSession?.getAccessToken();
    if (!token) return;

    const response = await fetch(`${API_URL}/users/dashboard/data`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      console.warn('Dashboard data fetch returned non-OK status:', response.status);
      return;
    }

    renderStats(latestTransactions);
  } catch (error) {
    console.error('Failed to fetch dashboard data:', error);
  }
}

async function initDashboard() {
  const session = await window.authSession.requireSession('/dashboard');

  if (!session) {
    return;
  }

  bindActionEvents();
  bindUidEvents();
  hydrateProfile();
  hydrateAccountSummary();
  fetchWallet();
  fetchGameUidStatus();
  fetchTransactions().then(fetchDashboardData);

  setInterval(fetchGameUidStatus, 60000);
}

function bindActionEvents() {
  const logoutBtn = document.getElementById('logoutButton');
  if (logoutBtn) logoutBtn.addEventListener('click', logout);

  const refreshBtn = document.getElementById('refreshTransactionsButton');
  if (refreshBtn) refreshBtn.addEventListener('click', fetchTransactions);
}

function bindUidEvents() {
  const linkForm = document.getElementById('linkUidForm');
  if (linkForm) linkForm.addEventListener('submit', handleLinkUid);

  const verifyBtn = document.getElementById('verifyUidButton');
  if (verifyBtn) verifyBtn.addEventListener('click', handleVerifyUid);

  const copyBtn = document.getElementById('copyChallengeButton');
  if (copyBtn) copyBtn.addEventListener('click', copyChallengeCode);
}

async function fetchGameUidStatus() {
  try {
    latestUidStatus = await window.gameUidApi.fetchStatus();
    renderGameUidState();
  } catch (error) {
    if (error.status === 401 || error.status === 403) {
      logout();
      return;
    }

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
    const balanceDisplay = document.getElementById('balanceDisplay');
    if (balanceDisplay) {
      balanceDisplay.textContent = `${formatNumber(wallet.balance)} coin`;
    }

    const gemsDisplay = document.getElementById('gemsDisplay');
    if (gemsDisplay) {
      gemsDisplay.textContent = formatNumber(wallet.gems || 0);
    }

    const walletCoinBalance = document.getElementById('walletCoinBalance');
    if (walletCoinBalance) {
      walletCoinBalance.textContent = formatNumber(wallet.balance || wallet.coins || 0);
    }

    const walletGemBalance = document.getElementById('walletGemBalance');
    if (walletGemBalance) {
      walletGemBalance.textContent = formatNumber(wallet.gems || wallet.gems || 0);
    }
  } catch (error) {
    console.error(error);
    setFeedback('warning', t('dashboard.feedback.wallet_failed', 'Gagal memuat wallet.'));
  }
}

async function fetchTransactions() {
  const list = document.getElementById('transactionList');
  if (!list) {
    return;
  }

  // Jika kita sudah punya data sebelumnya, kita bisa langsung render atau biarkan background loading
  // Untuk feedback UX yang lebih smooth, jika list sudah ada isinya, kita beri opacity sedikit saja
  // alih-alih mengosongkannya sepenuhnya.
  const hasExistingData = latestTransactions && latestTransactions.length > 0;

  if (!hasExistingData) {
    list.innerHTML = '';
    const loading = document.createElement('li');
    loading.className = 'transaction-empty loading';
    loading.textContent = t('dashboard.history.loading', 'Memuat transaksi...');
    list.appendChild(loading);
  } else {
    list.style.opacity = '0.6';
  }

  list.setAttribute('aria-live', 'polite');
  list.setAttribute('aria-busy', 'true');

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
    list.style.opacity = '1';
    renderTransactions(latestTransactions);
  } catch (error) {
    list.style.opacity = '1';
    list.removeAttribute('aria-busy');
    console.error(error);
    latestTransactions = [];
    list.innerHTML = '';

    const failure = document.createElement('li');
    failure.className = 'transaction-empty';
    failure.textContent = t('dashboard.history.error', 'Riwayat transaksi gagal dimuat.');
    list.appendChild(failure);

    setFeedback('warning', t('dashboard.history.error', 'Riwayat transaksi gagal dimuat.'));
  }
}

async function handleLinkUid(event) {
  event.preventDefault();

  const gameUidInput = document.getElementById('gameUidInput');
  const nextGameUid = gameUidInput ? gameUidInput.value.trim() : '';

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

async function copyChallengeCode() {
  const code = latestUidStatus?.challenge?.challenge_code;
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
  window.authSession.logout('/login?redirect=/dashboard');
}
