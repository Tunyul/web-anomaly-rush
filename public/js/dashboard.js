const API_URL = '/api/v1';
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || 'null');
let latestTransactions = [];

if (!token || !user) {
    window.location.href = 'login.html?redirect=dashboard.html';
}

document.addEventListener('DOMContentLoaded', () => {
    hydrateProfile();
    fetchWallet();
    fetchTransactions();
});

document.addEventListener('app:language-changed', () => {
    hydrateProfile();
    renderTransactions(latestTransactions);
});

window.loadTransactions = fetchTransactions;
window.logout = logout;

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

function setFeedback(type, message) {
    const feedback = document.getElementById('dashboardFeedback');
    feedback.textContent = message;
    feedback.className = `status-banner status-${type}`;
}

function hydrateProfile() {
    document.getElementById('welcomeName').textContent = user.username || 'Petualang';
    document.getElementById('profileName').textContent = user.username || '-';
    document.getElementById('profileId').textContent = user.id || '-';
    document.getElementById('profileRole').textContent = user.role || '-';
}

async function fetchWallet() {
    try {
        const response = await fetch(`${API_URL}/users/wallet`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (response.status === 401 || response.status === 403) {
            logout();
            return;
        }

        if (!response.ok) {
            setFeedback('warning', t('dashboard.feedback.wallet_failed', 'Gagal memuat wallet.'));
            return;
        }

        const wallet = await response.json();
        document.getElementById('balanceDisplay').textContent = formatCurrency(wallet.balance);
        document.getElementById('gemsDisplay').textContent = Number(wallet.gems || 0).toLocaleString('id-ID');
    } catch (error) {
        console.error(error);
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
        const response = await fetch(`${API_URL}/users/transactions`, {
            headers: {
                'Authorization': `Bearer ${token}`,
            },
        });

        if (response.status === 401 || response.status === 403) {
            logout();
            return;
        }

        if (!response.ok) {
            throw new Error('Failed to fetch transactions');
        }

        latestTransactions = await response.json();
        renderTransactions(latestTransactions);
    } catch (error) {
        console.error(error);
        list.innerHTML = '';

        const failure = document.createElement('li');
        failure.className = 'transaction-empty';
        failure.textContent = t('dashboard.history.error', 'Riwayat transaksi gagal dimuat.');
        list.appendChild(failure);

        setFeedback('warning', t('dashboard.history.error', 'Riwayat transaksi gagal dimuat.'));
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
        icon.className = transaction.grant_type === 'gems'
            ? 'fa-solid fa-gem'
            : 'fa-solid fa-wallet';
        iconWrap.appendChild(icon);

        const meta = document.createElement('div');
        meta.className = 'transaction-meta';

        const title = document.createElement('strong');
        title.textContent = transaction.product_name || t('dashboard.history.default_title', 'Top-up wallet');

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
        const displayGrantAmount = transaction.status === 'success'
            ? transaction.granted_amount
            : transaction.requested_grant_amount;
        amount.textContent = transaction.grant_type === 'gems'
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

    if (normalized === 'expired') {
        return t('dashboard.history.status.expired', 'Kedaluwarsa');
    }

    return normalized.toUpperCase();
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html?redirect=dashboard.html';
}
