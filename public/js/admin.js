const ADMIN_API_URL = '/api/v1/admin';

const adminState = {
  overview: null,
  transactions: [],
  transactionPagination: { currentPage: 1, totalPages: 1, totalItems: 0 },
  transactionFilter: 'all',
  auditLogs: [],
  auditPagination: { currentPage: 1, totalPages: 1, totalItems: 0 },
  canSimulateSuccess: false,
};

const formatDateTime = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
};

const escapeHtml = (value) =>
  String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const setFeedback = (tone, message) => {
  const banner = document.getElementById('adminFeedback');

  if (!banner) {
    return;
  }

  if (!message) {
    banner.textContent = '';
    banner.className = 'status-banner hidden';
    return;
  }

  banner.textContent = message;
  banner.className = `status-banner status-${tone}`;
};

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'success':
    case 'paid':
    case 'granting':
      return 'admin-badge admin-badge--success';
    case 'needs_manual_review':
    case 'pending':
      return 'admin-badge admin-badge--warning';
    case 'failed':
    case 'cancelled':
    case 'expired':
      return 'admin-badge admin-badge--danger';
    default:
      return 'admin-badge admin-badge--info';
  }
};

const getStatusLabel = (status) => {
  const key = `dashboard.history.status.${status}`;
  const fallbackMap = {
    pending: 'Pending',
    paid: 'Paid',
    granting: 'Granting',
    success: 'Success',
    failed: 'Failed',
    cancelled: 'Cancelled',
    expired: 'Expired',
    needs_manual_review: 'Manual review',
  };
  return t(key, fallbackMap[status] || status || '-');
};

const renderStats = (stats = {}) => {
  const setStat = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.textContent = value;
  };

  setStat('adminStatUsers', formatNumber(stats.total_users || 0));
  setStat('adminStatActiveUsers', formatNumber(stats.active_users || 0));
  setStat('adminStatVerifiedUsers', formatNumber(stats.uid_verified_users || 0));
  setStat('adminStatPendingOrders', formatNumber(stats.pending_orders || 0));
  setStat('adminStatManualReviewOrders', formatNumber(stats.manual_review_orders || 0));
  setStat('adminStatPaidVolume', formatCurrency(stats.paid_volume || 0));
};

const renderTransactions = () => {
  const body = document.getElementById('adminTransactionsBody');

  if (!body) {
    return;
  }

  const transactions = adminState.transactions;

  if (!transactions.length) {
    body.innerHTML = `<tr><td colspan="6" class="admin-empty">${t(
      'admin.transactions.empty',
      'Tidak ada order pada filter ini.',
    )}</td></tr>`;
    return;
  }

  body.innerHTML = transactions
    .map((transaction) => {
      const canOpenPayment = Boolean(transaction.payment_url);
      const canSimulate =
        adminState.canSimulateSuccess &&
        Boolean(transaction.mock_mode) &&
        ['pending', 'paid', 'granting'].includes(transaction.status);

      return `
        <tr>
          <td>
            <div class="admin-order-title">
              <strong>${escapeHtml(transaction.order_id)}</strong>
              <span>${escapeHtml(formatDateTime(transaction.created_at))}</span>
            </div>
          </td>
          <td>
            <div class="admin-user-title">
              <strong>${escapeHtml(transaction.username || '-')}</strong>
              <span>${escapeHtml(transaction.email || '-')}</span>
            </div>
          </td>
          <td>
            <div class="admin-badge-row">
              <span class="${getStatusBadgeClass(transaction.status)}">${escapeHtml(
                getStatusLabel(transaction.status),
              )}</span>
              <span class="${getStatusBadgeClass(transaction.grant_status || 'info')}">${escapeHtml(
                transaction.grant_status ? `Grant ${transaction.grant_status}` : 'Grant -',
              )}</span>
            </div>
          </td>
          <td>
            <div class="admin-user-title">
              <strong>${escapeHtml(formatCurrency(transaction.amount, transaction.currency))}</strong>
              <span>${escapeHtml(transaction.payment_method || '-')}</span>
            </div>
          </td>
          <td>
            <div class="admin-user-title">
              <strong>${escapeHtml(transaction.game_uid || '-')}</strong>
              <span>${escapeHtml(transaction.product_name || '-')}</span>
            </div>
          </td>
          <td>
            <div class="admin-action-row">
              <button
                class="admin-inline-btn"
                type="button"
                data-transaction-action="copy-order"
                data-order-id="${escapeHtml(transaction.order_id)}"
              >
                Copy order
              </button>
              <button
                class="admin-inline-btn admin-inline-btn--secondary"
                type="button"
                data-transaction-action="open-payment"
                data-payment-url="${escapeHtml(transaction.payment_url || '')}"
                ${canOpenPayment ? '' : 'disabled'}
              >
                Open payment
              </button>
              <button
                class="admin-inline-btn admin-inline-btn--accent"
                type="button"
                data-transaction-action="simulate-success"
                data-order-id="${escapeHtml(transaction.order_id)}"
                ${canSimulate ? '' : 'disabled'}
              >
                Simulate
              </button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
};

const renderUsers = (currentUserId) => {
  const body = document.getElementById('adminUsersBody');

  if (!body) {
    return;
  }

  if (!adminState.overview) {
    body.innerHTML = `<tr><td colspan="6" class="admin-empty">Memuat data...</td></tr>`;
    return;
  }

  const users = adminState.overview?.recent_users || [];

  if (!users.length) {
    body.innerHTML = `<tr><td colspan="6" class="admin-empty">${t(
      'admin.users.empty',
      'Belum ada user.',
    )}</td></tr>`;
    return;
  }

  body.innerHTML = users
    .map((user) => {
      const isCurrentUser = Number(user.id) === Number(currentUserId);

      return `
        <tr>
          <td>
            <div class="admin-user-title">
              <strong>${escapeHtml(user.username)}</strong>
              <span>${escapeHtml(user.email)}</span>
            </div>
          </td>
          <td>
            <div class="admin-badge-row">
              <span class="admin-badge admin-badge--info">${escapeHtml(user.role)}</span>
              ${
                user.game_uid_verified
                  ? '<span class="admin-badge admin-badge--success">UID verified</span>'
                  : '<span class="admin-badge admin-badge--warning">UID pending</span>'
              }
            </div>
          </td>
          <td>
            <div class="admin-user-title">
              <strong>${escapeHtml(user.game_uid || '-')}</strong>
              <span>${escapeHtml(formatDateTime(user.created_at))}</span>
            </div>
          </td>
          <td>
            <div class="admin-user-title">
              <strong>${escapeHtml(formatCurrency(user.wallet_balance, user.wallet_currency))}</strong>
              <span>${escapeHtml(
                `${formatNumber(user.wallet_gems || 0)} ${t('dashboard.stats.gems', 'diamond')}`,
              )}</span>
            </div>
          </td>
          <td>
            <span class="${
              user.is_active
                ? 'admin-badge admin-badge--success'
                : 'admin-badge admin-badge--danger'
            }">
              ${user.is_active ? 'Active' : 'Disabled'}
            </span>
          </td>
          <td>
            <div class="admin-action-row">
              <button
                class="admin-inline-btn"
                type="button"
                data-user-action="copy-email"
                data-user-email="${escapeHtml(user.email)}"
              >
                Copy email
              </button>
              <button
                class="admin-inline-btn ${user.is_active ? 'admin-inline-btn--danger' : 'admin-inline-btn--accent'}"
                type="button"
                data-user-action="toggle-active"
                data-user-id="${escapeHtml(user.id)}"
                ${isCurrentUser ? 'disabled' : ''}
              >
                ${user.is_active ? 'Disable' : 'Activate'}
              </button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
};

const renderAuditLogs = () => {
  const list = document.getElementById('adminAuditList');

  if (!list) {
    return;
  }

  const logs = adminState.auditLogs;

  if (!logs.length) {
    list.innerHTML = `<div class="admin-empty admin-empty--card">${t(
      'admin.audit.empty',
      'Belum ada audit log.',
    )}</div>`;
    return;
  }

  list.innerHTML = logs
    .map((log) => {
      const changePreview = Object.keys(log.changes || {}).length
        ? escapeHtml(JSON.stringify(log.changes))
        : 'Tanpa detail tambahan';

      return `
        <article class="admin-audit-item">
          <div class="admin-audit-top">
            <strong>${escapeHtml(log.action)}</strong>
            <span class="admin-audit-meta">${escapeHtml(formatDateTime(log.created_at))}</span>
          </div>
          <div class="admin-muted">
            ${escapeHtml(log.username || 'system')} · ${escapeHtml(log.entity_type || '-')} · ${escapeHtml(
              log.entity_id || '-',
            )}
          </div>
          <code class="admin-code">${changePreview}</code>
        </article>
      `;
    })
    .join('');

  const { currentPage, totalPages } = adminState.auditPagination;
  if (currentPage < totalPages) {
    const loadMoreBtn = document.createElement('button');
    loadMoreBtn.className = 'admin-inline-btn admin-inline-btn--secondary';
    loadMoreBtn.style.width = '100%';
    loadMoreBtn.style.marginTop = '1rem';
    loadMoreBtn.style.justifyContent = 'center';
    loadMoreBtn.textContent = 'Load More';
    loadMoreBtn.addEventListener('click', () => {
      loadMoreBtn.disabled = true;
      loadMoreBtn.textContent = 'Memuat...';
      void fetchAuditLogs(currentPage + 1);
    });
    list.appendChild(loadMoreBtn);
  }
};

const syncFilterButtons = () => {
  document.querySelectorAll('[data-admin-filter]').forEach((button) => {
    const isActive = button.dataset.adminFilter === adminState.transactionFilter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', String(isActive));
  });
};

const renderTransactionPagination = () => {
  const container = document.getElementById('adminTransactionsPagination');
  if (!container) return;

  const { currentPage, totalPages, totalItems } = adminState.transactionPagination;

  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  container.innerHTML = `
    <div class="admin-pagination">
      <button id="adminTxPrev" class="admin-inline-btn" ${currentPage === 1 ? 'disabled' : ''}>
        Previous
      </button>
      <span class="admin-pagination-text">
        Page ${currentPage} of ${totalPages} (${totalItems} items)
      </span>
      <button id="adminTxNext" class="admin-inline-btn" ${currentPage >= totalPages ? 'disabled' : ''}>
        Next
      </button>
    </div>
  `;

  const prevBtn = document.getElementById('adminTxPrev');
  if (prevBtn) {
    prevBtn.addEventListener('click', () => fetchTransactions(currentPage - 1));
  }

  const nextBtn = document.getElementById('adminTxNext');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => fetchTransactions(currentPage + 1));
  }
};

const renderOverview = (currentUserId) => {
  renderStats(adminState.overview?.stats || {});
  renderUsers(currentUserId);
};

const renderTransactionView = () => {
  renderTransactions();
  renderTransactionPagination();
  syncFilterButtons();
};

const fetchOverview = async (currentUserId, withNotice = false) => {
  const refreshButton = document.getElementById('adminRefreshButton');

  if (refreshButton) {
    refreshButton.disabled = true;
  }

  if (withNotice) {
    setFeedback('warning', 'Memuat ulang panel admin...');
  }

  try {
    const response = await window.authSession.fetchWithAuth(`${ADMIN_API_URL}/overview`);

    if (response.status === 403) {
      window.location.href = '/dashboard';
      return;
    }

    if (!response.ok) {
      throw new Error('Failed to load admin overview.');
    }

    adminState.overview = await response.json();
    adminState.canSimulateSuccess = Boolean(adminState.overview?.actions?.can_simulate_success);
    renderOverview(currentUserId);
    renderTransactionView();
    setFeedback('success', 'Panel admin aktif.');
  } catch (error) {
    console.error(error);
    setFeedback('danger', 'Panel admin gagal dimuat.');
  } finally {
    if (refreshButton) {
      refreshButton.disabled = false;
    }
  }
};

const fetchTransactions = async (page = 1) => {
  const body = document.getElementById('adminTransactionsBody');
  const paginationContainer = document.getElementById('adminTransactionsPagination');

  if (body) {
    body.innerHTML = `<tr><td colspan="6" class="admin-empty">Memuat transaksi...</td></tr>`;
  }
  if (paginationContainer) {
    paginationContainer.innerHTML = '';
  }

  try {
    const url = new URL(`${ADMIN_API_URL}/transactions`, window.location.origin);
    url.searchParams.set('page', page);
    if (adminState.transactionFilter !== 'all') {
      url.searchParams.set('status', adminState.transactionFilter);
    }

    const response = await window.authSession.fetchWithAuth(url.toString());

    if (!response.ok) {
      throw new Error('Failed to load transactions');
    }

    const data = await response.json();
    adminState.transactions = data.transactions;
    adminState.transactionPagination = data.pagination;
    renderTransactionView();
  } catch (error) {
    setFeedback('danger', 'Gagal memuat daftar transaksi.');
  }
};

const fetchAuditLogs = async (page = 1) => {
  const list = document.getElementById('adminAuditList');

  if (page === 1 && list) {
    list.innerHTML = `<div class="admin-empty admin-empty--card">Memuat data...</div>`;
  }

  try {
    const url = new URL(`${ADMIN_API_URL}/audit-logs`, window.location.origin);
    url.searchParams.set('page', page);

    const response = await window.authSession.fetchWithAuth(url.toString());

    if (!response.ok) {
      throw new Error('Failed to load audit logs');
    }

    const data = await response.json();

    adminState.auditLogs =
      page === 1 ? data.audit_logs : [...adminState.auditLogs, ...data.audit_logs];
    adminState.auditPagination = data.pagination;

    renderAuditLogs();
  } catch (error) {
    setFeedback('danger', 'Gagal memuat audit log.');
  }
};

const copyText = async (value, successMessage) => {
  try {
    await navigator.clipboard.writeText(String(value || ''));
    setFeedback('success', successMessage);
  } catch (error) {
    console.error(error);
    setFeedback('danger', 'Clipboard gagal dipakai.');
  }
};

const handleTransactionAction = async (event, currentUserId) => {
  const button = event.target.closest('[data-transaction-action]');

  if (!button) {
    return;
  }

  const { transactionAction, orderId, paymentUrl } = button.dataset;

  if (transactionAction === 'copy-order') {
    await copyText(orderId, `Order ${orderId} disalin.`);
    return;
  }

  if (transactionAction === 'open-payment') {
    if (paymentUrl) {
      window.open(paymentUrl, '_blank', 'noopener,noreferrer');
    }
    return;
  }

  if (transactionAction === 'simulate-success' && orderId) {
    const originalText = button.textContent;
    button.disabled = true;
    button.textContent = 'Memproses...';

    try {
      const response = await window.authSession.fetchWithAuth(
        `${ADMIN_API_URL}/transactions/${encodeURIComponent(orderId)}/simulate-success`,
        {
          method: 'POST',
        },
      );

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload?.error || 'Simulation failed.');
      }

      setFeedback('success', `Order ${orderId} diproses ke ${payload.status}.`);
      await fetchTransactions(adminState.transactionPagination.currentPage);
    } catch (error) {
      console.error(error);
      setFeedback('danger', error.message || 'Simulasi gagal.');
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
};

const handleUserAction = async (event, currentUserId) => {
  const button = event.target.closest('[data-user-action]');

  if (!button) {
    return;
  }

  const { userAction, userEmail, userId } = button.dataset;

  if (userAction === 'copy-email') {
    await copyText(userEmail, `Email ${userEmail} disalin.`);
    return;
  }

  if (userAction === 'toggle-active' && userId) {
    const originalText = button.textContent;
    button.disabled = true;
    button.textContent = 'Memproses...';

    try {
      const response = await window.authSession.fetchWithAuth(
        `${ADMIN_API_URL}/users/${encodeURIComponent(userId)}/toggle-active`,
        {
          method: 'POST',
        },
      );

      const payload = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(payload?.error || 'User update failed.');
      }

      setFeedback('success', payload.message || 'User diperbarui.');
      await fetchOverview(currentUserId); // Refreshing users is correct here
    } catch (error) {
      console.error(error);
      setFeedback('danger', error.message || 'User gagal diubah.');
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  }
};

const bindEvents = (currentUserId) => {
  const refreshBtn = document.getElementById('adminRefreshButton');
  if (refreshBtn) {
    refreshBtn.addEventListener('click', () => {
      void fetchOverview(currentUserId, true);
    });
  }

  const logoutBtn = document.getElementById('adminLogoutButton');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      window.authSession.logout('/login?redirect=/admin');
    });
  }

  document.querySelectorAll('[data-admin-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      adminState.transactionFilter = button.dataset.adminFilter || 'all';
      void fetchTransactions(1);
    });
  });

  const txBody = document.getElementById('adminTransactionsBody');
  if (txBody) {
    txBody.addEventListener('click', (event) => {
      void handleTransactionAction(event, currentUserId);
    });
  }

  const usersBody = document.getElementById('adminUsersBody');
  if (usersBody) {
    usersBody.addEventListener('click', (event) => {
      void handleUserAction(event, currentUserId);
    });
  }
};

const initAdmin = async () => {
  const session = await window.authSession.requireSession('/admin');

  if (!session?.user) {
    return;
  }

  if (session.user.role !== 'admin') {
    window.location.href = '/dashboard';
    return;
  }

  const identityChip = document.getElementById('adminIdentityChip');
  if (identityChip) {
    identityChip.textContent = `${session.user.username} · ${session.user.role || 'user'}`;
  }

  bindEvents(session.user.id);
  renderOverview(session.user.id); // Renders loading states for non-transaction parts
  await Promise.all([fetchOverview(session.user.id), fetchTransactions(1), fetchAuditLogs(1)]);
};

document.addEventListener('DOMContentLoaded', () => {
  void initAdmin();
});
