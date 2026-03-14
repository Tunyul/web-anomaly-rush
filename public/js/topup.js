const API_URL = '/api/v1';
const token = localStorage.getItem('token');
const user = JSON.parse(localStorage.getItem('user') || 'null');

const state = {
    products: [],
    selectedProductId: null,
    selectedPayment: 'card',
    activeOrder: null,
    wallet: null,
};

document.addEventListener('DOMContentLoaded', () => {
    bindEvents();
    renderAccountState();
    fetchProducts();

    if (token && user) {
        fetchWallet();
    }

    updatePayButtonState();
});

document.addEventListener('app:language-changed', () => {
    updateSelectionSummary();

    if (state.wallet) {
        document.getElementById('accountBalance').textContent = formatCurrency(state.wallet.balance, state.wallet.currency || 'IDR');
        document.getElementById('accountGems').textContent = Number(state.wallet.gems || 0).toLocaleString('id-ID');
    }

    if (state.activeOrder) {
        renderOrder(state.activeOrder);
    }
});

function bindEvents() {
    document.querySelectorAll('.payment-option').forEach((button) => {
        button.addEventListener('click', () => selectPayment(button.dataset.payment));
    });

    document.getElementById('btnPay').addEventListener('click', processTopup);
    document.getElementById('simulateButton').addEventListener('click', simulateSuccess);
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

function formatCurrency(value, currency = 'IDR') {
    const locale = currency === 'IDR' ? 'id-ID' : 'en-US';

    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
        maximumFractionDigits: currency === 'IDR' ? 0 : 2,
    }).format(Number(value || 0));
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

function setFeedback(type, message) {
    const feedback = document.getElementById('pageFeedback');
    feedback.textContent = message;
    feedback.className = `status-banner status-${type}`;
}

function clearFeedback() {
    document.getElementById('pageFeedback').className = 'status-banner hidden';
}

function renderAccountState() {
    const signedIn = document.getElementById('accountSignedIn');
    const signedOut = document.getElementById('accountSignedOut');

    if (token && user) {
        signedIn.classList.remove('hidden');
        signedOut.classList.add('hidden');
        document.getElementById('accountUsername').textContent = user.username || '-';
        document.getElementById('accountUserId').textContent = user.id || '-';
    } else {
        signedIn.classList.add('hidden');
        signedOut.classList.remove('hidden');
    }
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
            setFeedback('warning', t('topup.feedback.wallet_failed', 'Gagal memuat ringkasan wallet.'));
            return;
        }

        const wallet = await response.json();
        state.wallet = wallet;
        document.getElementById('accountBalance').textContent = formatCurrency(wallet.balance, wallet.currency || 'IDR');
        document.getElementById('accountGems').textContent = Number(wallet.gems || 0).toLocaleString('id-ID');
    } catch (error) {
        console.error(error);
        setFeedback('warning', t('topup.feedback.wallet_failed', 'Gagal memuat ringkasan wallet.'));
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
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'item-card';
        button.dataset.productId = product.id;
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
        icon.className = product.icon_class || 'fa-solid fa-gem';
        iconWrap.appendChild(icon);

        const amount = document.createElement('div');
        amount.className = 'item-amount';
        amount.textContent = product.name;

        const price = document.createElement('div');
        price.className = 'item-price';
        price.textContent = formatCurrency(product.price);

        button.appendChild(iconWrap);
        button.appendChild(amount);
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
    const canSubmit = Boolean(token && user && getSelectedProduct());
    button.disabled = !canSubmit || isLoading;
}

function renderOrder(order, statusOverride) {
    state.activeOrder = statusOverride ? { ...order, status: statusOverride } : order;

    document.getElementById('orderCard').classList.remove('hidden');
    document.getElementById('orderIdValue').textContent = state.activeOrder.order_id;
    document.getElementById('orderStatusValue').textContent = String(state.activeOrder.status).toUpperCase();
    document.getElementById('orderAmountValue').textContent = formatCurrency(
        state.activeOrder.amount,
        state.activeOrder.currency || 'IDR'
    );

    const paymentLink = document.getElementById('paymentLink');
    const hasPaymentUrl = Boolean(state.activeOrder.payment_url);
    paymentLink.href = hasPaymentUrl ? state.activeOrder.payment_url : '#';
    paymentLink.classList.toggle('hidden', !hasPaymentUrl);

    const simulateButton = document.getElementById('simulateButton');
    const canSimulate = ['localhost', '127.0.0.1'].includes(window.location.hostname);
    simulateButton.classList.toggle('hidden', !canSimulate || !state.activeOrder.mock_mode);
}

async function processTopup() {
    clearFeedback();

    if (!token || !user) {
        setFeedback('warning', t('topup.feedback.login_required', 'Login diperlukan untuk membuat pesanan.'));
        return;
    }

    const product = getSelectedProduct();

    if (!product) {
        setFeedback('warning', t('topup.feedback.select_package', 'Pilih paket top-up terlebih dahulu.'));
        return;
    }

    updatePayButtonState(true);

    try {
        const response = await fetch(`${API_URL}/topup/create-order`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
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
        setFeedback('success', t('topup.feedback.order_created', 'Pesanan berhasil dibuat dan menunggu pembayaran.'));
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
        const response = await fetch(`${API_URL}/topup/dev/simulate-success`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
            },
            body: JSON.stringify({
                order_id: state.activeOrder.order_id,
            }),
        });

        const data = await response.json();

        if (!response.ok) {
            setFeedback('warning', data.error || t('topup.feedback.simulate_unavailable', 'Simulator pembayaran tidak tersedia.'));
            return;
        }

        renderOrder(state.activeOrder, data.status || 'success');
        setFeedback('success', t('topup.feedback.simulate_success', 'Pembayaran berhasil disimulasikan. Wallet diperbarui.'));
        document.getElementById('simulateButton').classList.add('hidden');
        fetchWallet();
    } catch (error) {
        console.error(error);
        setFeedback('error', t('topup.feedback.simulate_unavailable', 'Simulator pembayaran tidak tersedia.'));
    }
}

function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html?redirect=topup.html';
}
