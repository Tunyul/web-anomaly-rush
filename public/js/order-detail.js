const ORDER_DETAIL_API_URL = '/api/v1';
const ACTIVE_ORDER_STATUSES = new Set(['created', 'pending', 'paid']);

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

const orderLifecycleSteps = [
  {
    key: 'created',
    title: 'Order dibuat',
    body: 'Checkout resmi sudah tercatat untuk akun login dan target UID ini.',
  },
  {
    key: 'pending',
    title: 'Menunggu pembayaran',
    body: 'Provider masih membaca pembayaran atau menunggu webhook yang valid.',
  },
  {
    key: 'paid',
    title: 'Settlement backend',
    body: 'Provider sudah sukses dan backend sedang memproses grant secara aman.',
  },
  {
    key: 'success',
    title: 'Grant final',
    body: 'Reward paket sudah tercatat ke akun dan siap dipakai di game.',
  },
];

let orderPollTimer = null;

document.addEventListener('DOMContentLoaded', () => {
  initOrderDetailPage();
});

async function initOrderDetailPage() {
  const session = await window.authSession.requireSession(window.location.pathname);

  if (!session) {
    return;
  }

  const refreshButton = document.getElementById('refreshOrderButton');
  if (refreshButton) {
    refreshButton.addEventListener('click', () => loadOrderDetail(true));
  }

  await loadOrderDetail(false);
}

async function loadOrderDetail(manualRefresh) {
  clearPollTimer();
  setOrderFeedback('', '');
  const orderId = getOrderIdFromPath();

  if (!orderId) {
    setOrderFeedback('error', 'Order ID tidak valid.');
    return;
  }

  if (manualRefresh) {
    setOrderFeedback('warning', 'Memuat ulang status order...');
  }

  try {
    const response = await window.authSession.fetchWithAuth(
      `${ORDER_DETAIL_API_URL}/topup/order/${encodeURIComponent(orderId)}`,
    );

    if (!response.ok) {
      throw new Error('Order tidak ditemukan atau tidak bisa dibaca.');
    }

    const order = await response.json();
    renderOrderDetail(order);

    if (ACTIVE_ORDER_STATUSES.has(resolveOrderState(order))) {
      orderPollTimer = window.setTimeout(() => loadOrderDetail(false), 5000);
    }
  } catch (error) {
    setOrderFeedback('error', error.message || 'Status order gagal dimuat.');
  }
}

function renderOrderDetail(order) {
  const normalizedState = resolveOrderState(order);
  const state = getOrderState(normalizedState);
  const presentation = getOrderProductPresentation(order);
  const paymentButton = document.getElementById('paymentUrlButton');
  const pollNote = document.getElementById('orderPollNote');
  const statusChip = document.getElementById('orderStatusChip');

  document.getElementById('orderPageTitle').textContent = order.product_name || order.order_id;
  document.getElementById('orderProductName').textContent = order.product_name || 'Official Order';
  document.getElementById('orderProductMeta').textContent =
    `${presentation.lane} • ${order.order_id} • ${String(
      order.payment_method || '-',
    ).toUpperCase()}`;
  document.getElementById('orderProductIcon').src = presentation.asset;
  document.getElementById('orderStatusMessage').textContent = buildStatusMessage(order);

  statusChip.className = `status-chip status-chip-${state.tone}`;
  statusChip.textContent = state.label;

  if (paymentButton) {
    paymentButton.classList.toggle('hidden', !order.payment_url);
    paymentButton.href = order.payment_url || '#';
  }

  if (pollNote) {
    const shouldPoll = ACTIVE_ORDER_STATUSES.has(normalizedState);
    pollNote.classList.toggle('hidden', !shouldPoll);
  }

  renderOrderLifecycle(order);
  renderOrderFacts(order);
  renderGrantList(order);
  setOrderFeedback('', '');
}

function renderOrderLifecycle(order) {
  const container = document.getElementById('orderLifecycleList');

  if (!container) {
    return;
  }

  const normalizedState = resolveOrderState(order);
  const blockedStates = new Set(['failed', 'expired', 'cancelled']);
  const isBlocked = blockedStates.has(normalizedState);
  const isSuccess = normalizedState === 'success';
  const currentIndex = {
    created: 0,
    pending: 1,
    paid: 2,
    success: 3,
    failed: 1,
    expired: 1,
    cancelled: 1,
  }[normalizedState];

  container.innerHTML = orderLifecycleSteps
    .map((step, index) => {
      let visualState = 'waiting';

      if (isSuccess) {
        visualState = 'complete';
      } else if (index < currentIndex) {
        visualState = 'complete';
      } else if (index === currentIndex) {
        visualState = isBlocked ? 'blocked' : 'current';
      }

      const body = visualState === 'blocked' ? buildStatusMessage(order) : step.body;
      const statusLabel =
        visualState === 'complete'
          ? 'Selesai'
          : visualState === 'current'
            ? 'Aktif'
            : visualState === 'blocked'
              ? 'Terhenti'
              : 'Menunggu';

      return `
        <article class="order-lifecycle-step is-${visualState}">
          <div class="order-lifecycle-step-head">
            <span class="order-lifecycle-index">${index + 1}</span>
            <div>
              <strong>${escapeHtml(step.title)}</strong>
              <span class="order-lifecycle-state">${statusLabel}</span>
            </div>
          </div>
          <p>${escapeHtml(body)}</p>
        </article>
      `;
    })
    .join('');
}

function renderOrderFacts(order) {
  const details = document.getElementById('orderDetails');
  const rows = [
    ['Order ID', order.order_id],
    ['Status', String(resolveOrderState(order) || '-').toUpperCase()],
    ['Metode bayar', String(order.payment_method || '-').toUpperCase()],
    ['Nominal', formatCurrency(order.amount, order.currency || 'IDR')],
    ['Game UID', order.game_uid || '-'],
    ['Dibuat', formatDateTime(order.created_at)],
    ['Diperbarui', formatDateTime(order.updated_at)],
  ];

  if (order.settled_at) {
    rows.push(['Selesai', formatDateTime(order.settled_at)]);
  }

  details.innerHTML = rows
    .map(
      ([label, value]) => `
        <div class="detail-row">
          <span>${escapeHtml(label)}</span>
          <strong>${escapeHtml(value)}</strong>
        </div>
      `,
    )
    .join('');
}

function renderGrantList(order) {
  const breakdown = order.grant_breakdown || {};
  const list = document.getElementById('orderGrantList');
  const items = [];

  if (Number(breakdown.coins || 0) > 0) {
    items.push(`${formatNumber(breakdown.coins)} coin`);
  }

  if (Number(breakdown.gems || 0) > 0) {
    items.push(`${formatNumber(breakdown.gems)} gems`);
  }

  Object.entries(breakdown.powerups || {}).forEach(([key, value]) => {
    if (Number(value || 0) > 0) {
      items.push(`${formatNumber(value)} ${humanizePowerupKey(key)}`);
    }
  });

  if (!items.length) {
    items.push('Reward order dibaca dari backend setelah settlement.');
  }

  list.innerHTML = items.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
}

function buildStatusMessage(order) {
  const normalized = resolveOrderState(order);

  if (normalized === 'created') {
    return 'Order sudah dibuat. Lanjutkan pembayaran lalu tunggu status webhook masuk.';
  }

  if (normalized === 'pending') {
    return 'Pembayaran belum dikonfirmasi provider. Jika sudah membayar, tunggu refresh status berikutnya.';
  }

  if (normalized === 'paid') {
    return 'Pembayaran diterima provider. Backend sedang menyelesaikan grant ke akun Anda.';
  }

  if (normalized === 'success') {
    return 'Grant selesai. Reward paket sudah tercatat untuk akun dan UID ini.';
  }

  if (normalized === 'failed') {
    return 'Pembayaran gagal. Buat order baru jika ingin mencoba lagi.';
  }

  if (normalized === 'expired') {
    return 'Order melewati batas waktu pembayaran dan perlu dibuat ulang.';
  }

  if (normalized === 'cancelled') {
    return 'Order dibatalkan. Jika masih perlu top up, buat order baru dari katalog resmi.';
  }

  return 'Status order sedang dibaca dari backend.';
}

function resolveOrderState(order) {
  return String(order.transaction_status || order.order_state || order.status || '').toLowerCase();
}

function getOrderIdFromPath() {
  const parts = window.location.pathname.split('/').filter(Boolean);
  return parts[parts.length - 1] || '';
}

function getOrderState(status) {
  const normalized = String(status || '').toLowerCase();

  if (normalized === 'success') {
    return { label: 'SUCCESS', tone: 'success' };
  }

  if (normalized === 'failed') {
    return { label: 'FAILED', tone: 'failed' };
  }

  if (normalized === 'expired') {
    return { label: 'EXPIRED', tone: 'expired' };
  }

  if (normalized === 'cancelled') {
    return { label: 'CANCELLED', tone: 'cancelled' };
  }

  if (normalized === 'paid') {
    return { label: 'PAID', tone: 'paid' };
  }

  return { label: normalized ? normalized.toUpperCase() : 'PENDING', tone: 'pending' };
}

function getOrderProductPresentation(order) {
  return (
    orderProductPresentation[order.product_id] || {
      asset: '/assets/brand/logo.png',
      lane: 'Official order',
    }
  );
}

function formatDateTime(value) {
  const locale = document.documentElement.lang === 'en' ? 'en-US' : 'id-ID';

  return new Date(value).toLocaleString(locale, {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
}

function humanizePowerupKey(value) {
  return String(value || '')
    .replaceAll('_', ' ')
    .replaceAll('1hit', '1 hit')
    .trim();
}

function setOrderFeedback(type, message) {
  const feedback = document.getElementById('orderDetailFeedback');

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

function clearPollTimer() {
  if (orderPollTimer) {
    window.clearTimeout(orderPollTimer);
    orderPollTimer = null;
  }
}

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}
