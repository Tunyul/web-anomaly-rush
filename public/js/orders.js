const ORDERS_API_URL = '/api/v1';
const ACTIVE_ORDER_STATES = new Set(['created', 'pending', 'paid']);
const ATTENTION_ORDER_STATES = new Set(['failed', 'expired', 'cancelled']);

const orderStateCopy = {
  created: {
    label: 'CREATED',
    tone: 'pending',
  },
  pending: {
    label: 'PENDING',
    tone: 'pending',
  },
  paid: {
    label: 'PAID',
    tone: 'paid',
  },
  success: {
    label: 'SUCCESS',
    tone: 'success',
  },
  failed: {
    label: 'FAILED',
    tone: 'failed',
  },
  expired: {
    label: 'EXPIRED',
    tone: 'expired',
  },
  cancelled: {
    label: 'CANCELLED',
    tone: 'cancelled',
  },
};

const orderProductPresentation = {
  gems_small: {
    asset: '/assets/products/diamond-1024x1024.png',
    lane: 'Quick refill',
  },
  gems_standard: {
    asset: '/assets/products/diamond-1024x1024.png',
    lane: 'Most chosen',
  },
  gems_big: {
    asset: '/assets/products/diamond-1024x1024.png',
    lane: 'Event ready',
  },
  gems_mega: {
    asset: '/assets/products/diamond-1024x1024.png',
    lane: 'Heavy spender',
  },
  starter_bundle: {
    asset: '/assets/icons/icon_boost_96x96.png',
    lane: 'Starter bundle',
  },
  progress_bundle: {
    asset: '/assets/icons/icon_magnet_v1_96x96.png',
    lane: 'Progress boost',
  },
  cosmetic_bundle: {
    asset: '/assets/icons/icon_shield.png',
    lane: 'Style lane',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initOrdersPage();
});

async function initOrdersPage() {
  const session = await window.authSession.requireSession('/orders');

  if (!session) {
    return;
  }

  const refreshButton = document.getElementById('refreshOrdersButton');
  if (refreshButton) {
    refreshButton.addEventListener('click', loadOrders);
  }

  await loadOrders();
}

async function loadOrders() {
  setOrdersFeedback('', '');
  const list = document.getElementById('ordersList');

  if (!list) {
    return;
  }

  list.innerHTML = '<div class="grid-loading"><i class="fa-solid fa-spinner fa-spin"></i></div>';

  try {
    const response = await window.authSession.fetchWithAuth(`${ORDERS_API_URL}/users/transactions`);

    if (!response.ok) {
      throw new Error('Riwayat order gagal dimuat.');
    }

    const orders = await response.json();
    renderOrdersSummary(orders);
    renderOrders(orders);
  } catch (error) {
    renderOrdersSummary([]);
    renderOrders([]);
    setOrdersFeedback('error', error.message || 'Riwayat order gagal dimuat.');
  }
}

function renderOrdersSummary(orders) {
  const grid = document.getElementById('ordersSummaryGrid');

  if (!grid) {
    return;
  }

  const summary = {
    total: orders.length,
    active: 0,
    success: 0,
    attention: 0,
  };

  orders.forEach((order) => {
    const status = resolveOrderState(order);

    if (ACTIVE_ORDER_STATES.has(status)) {
      summary.active += 1;
    }

    if (status === 'success') {
      summary.success += 1;
    }

    if (ATTENTION_ORDER_STATES.has(status)) {
      summary.attention += 1;
    }
  });

  const cards = [
    {
      label: 'Total order',
      value: formatNumber(summary.total),
      note: 'Semua transaksi yang menempel ke akun login ini.',
    },
    {
      label: 'Masih berjalan',
      value: formatNumber(summary.active),
      note: 'Created, pending, atau paid yang masih perlu dipantau.',
    },
    {
      label: 'Grant selesai',
      value: formatNumber(summary.success),
      note: 'Order yang sudah final dan aman tercatat ke akun.',
    },
    {
      label: 'Perlu aksi',
      value: formatNumber(summary.attention),
      note: 'Failed, expired, atau cancelled yang biasanya perlu order ulang.',
    },
  ];

  grid.innerHTML = cards
    .map(
      (card) => `
        <article class="metric-card orders-summary-card">
          <span>${escapeHtml(card.label)}</span>
          <strong>${escapeHtml(card.value)}</strong>
          <small>${escapeHtml(card.note)}</small>
        </article>
      `,
    )
    .join('');
}

function renderOrders(orders) {
  const list = document.getElementById('ordersList');

  if (!list) {
    return;
  }

  if (!orders.length) {
    list.innerHTML =
      '<div class="transaction-empty">Belum ada order. Buka top up untuk membuat transaksi pertama.</div>';
    return;
  }

  list.innerHTML = orders
    .map((order) => {
      const normalizedState = resolveOrderState(order);
      const state = getOrderState(normalizedState);
      const presentation = getOrderProductPresentation(order);
      const primaryGrant = getOrderPrimaryGrant(order);

      return `
        <a class="order-card-link" href="/orders/${encodeURIComponent(order.order_id)}">
          <article class="transaction-item order-card-shell">
            <div class="transaction-main">
              <div class="transaction-icon transaction-icon--art">
                <img src="${presentation.asset}" alt="" loading="lazy" />
              </div>
              <div class="transaction-meta">
                <div class="order-card-head">
                  <span class="order-mini-chip">${escapeHtml(presentation.lane)}</span>
                </div>
                <h4>${escapeHtml(order.product_name || 'Official Order')}</h4>
                <span>${formatOrderDate(order.created_at)} • ${escapeHtml(order.order_id)}</span>
                <small>${escapeHtml(order.payment_method || 'payment')} • ${escapeHtml(order.game_uid || 'UID belum tertaut')}</small>
                <p class="order-inline-note">${escapeHtml(getOrderStatusNote(normalizedState))}</p>
              </div>
            </div>
            <div class="transaction-side">
              <strong>${primaryGrant}</strong>
              <span class="order-side-amount">${formatCurrency(order.amount, order.currency || 'IDR')}</span>
              <span class="status-chip status-chip-${state.tone}">${state.label}</span>
            </div>
          </article>
        </a>
      `;
    })
    .join('');
}

function resolveOrderState(order) {
  return String(order.transaction_status || order.order_state || order.status || '').toLowerCase();
}

function getOrderState(status) {
  const normalized = String(status || '').toLowerCase();
  return orderStateCopy[normalized] || { label: normalized.toUpperCase(), tone: 'paid' };
}

function getOrderProductPresentation(order) {
  return (
    orderProductPresentation[order.product_id] || {
      asset: '/assets/brand/logo.png',
      lane: 'Official order',
    }
  );
}

function getOrderStatusNote(status) {
  if (status === 'created') {
    return 'Checkout sudah dibuat. Lanjutkan pembayaran dari detail order.';
  }

  if (status === 'pending') {
    return 'Provider masih menunggu konfirmasi pembayaran atau webhook.';
  }

  if (status === 'paid') {
    return 'Provider sukses. Backend sedang menjalankan settlement dan grant.';
  }

  if (status === 'success') {
    return 'Reward sudah final dan aman tercatat untuk akun ini.';
  }

  if (status === 'failed') {
    return 'Pembayaran gagal. Buat order baru jika masih ingin melanjutkan.';
  }

  if (status === 'expired') {
    return 'Sesi pembayaran habis. Order baru diperlukan untuk checkout lagi.';
  }

  if (status === 'cancelled') {
    return 'Order dibatalkan sebelum selesai. Anda bisa mulai ulang dari katalog resmi.';
  }

  return 'Status order sedang dibaca dari backend.';
}

function getOrderPrimaryGrant(order) {
  const breakdown = order.grant_breakdown || {};
  const gems = Number(breakdown.gems || 0);
  const coins = Number(breakdown.coins || 0);

  if (gems > 0 && coins > 0) {
    return `${formatNumber(coins)} coin • ${formatNumber(gems)} gems`;
  }

  if (gems > 0) {
    return `${formatNumber(gems)} gems`;
  }

  if (coins > 0) {
    return `${formatNumber(coins)} coin`;
  }

  return formatCurrency(order.amount, order.currency || 'IDR');
}

function formatOrderDate(value) {
  const locale = document.documentElement.lang === 'en' ? 'en-US' : 'id-ID';

  return new Date(value).toLocaleDateString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function setOrdersFeedback(type, message) {
  const feedback = document.getElementById('ordersFeedback');

  if (!feedback) {
    return;
  }

  if (!type || !message) {
    feedback.className = 'status-banner hidden';
    feedback.textContent = '';
    return;
  }

  feedback.className = `status-banner status-${type}`;
  feedback.textContent = message;
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
