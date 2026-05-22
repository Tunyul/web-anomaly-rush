const ADMIN_API_URL = '/api/v1/admin';

const adminState = {
  overview: null,
  transactions: [],
  transactionPagination: { currentPage: 1, totalPages: 1, totalItems: 0 },
  transactionFilter: 'all',
  auditLogs: [],
  auditPagination: { currentPage: 1, totalPages: 1, totalItems: 0 },
  canSimulateSuccess: false,
  currentUserId: null,
  currentUsername: '',
  currentUserRole: '',
  isLoading: true,
  hasLoadedOnce: false,
};

const translate = (key, fallback, options = {}) => window.t(key, fallback, options);

const formatDateTime = (value) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return '-';
  }

  return new Intl.DateTimeFormat(document.documentElement.lang === 'en' ? 'en-US' : 'id-ID', {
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

const getRoleLabel = (role) =>
  translate(
    `admin.roles.${role}`,
    role === 'admin' ? 'Admin' : role === 'user' ? 'User' : role || '-',
  );

const renderIdentityChip = () => {
  const identityChip = document.getElementById('adminIdentityChip');

  if (!identityChip) {
    return;
  }

  if (!adminState.currentUsername) {
    identityChip.textContent = translate('admin.chips.identity_loading', 'Memuat sesi...');
    return;
  }

  identityChip.textContent = translate('admin.chips.identity_format', '{{username}} · {{role}}', {
    username: adminState.currentUsername,
    role: getRoleLabel(adminState.currentUserRole || 'user'),
  });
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
  return translate(key, fallbackMap[status] || status || '-');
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

const renderWireframe = () => {
  adminState.isLoading = true;
  const skeletonShell = document.querySelector('.admin-skeleton-shell');
  const feedback = document.getElementById('adminFeedback');

  if (skeletonShell) {
    skeletonShell.style.display = 'grid';
  }

  if (feedback) {
    feedback.className = 'status-banner hidden';
  }
};

const renderTransactions = () => {
  const body = document.getElementById('adminTransactionsBody');

  if (!body) {
    return;
  }

  const transactions = adminState.transactions;

  if (!transactions.length) {
    body.innerHTML = `<tr><td colspan="6" class="admin-empty">${translate(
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
                transaction.grant_status
                  ? translate('admin.transactions.grant_status', 'Grant {{status}}', {
                      status: transaction.grant_status,
                    })
                  : translate('admin.transactions.grant_empty', 'Grant -'),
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
                ${escapeHtml(translate('admin.transactions.actions.copy', 'Copy order'))}
              </button>
              <button
                class="admin-inline-btn admin-inline-btn--secondary"
                type="button"
                data-transaction-action="open-payment"
                data-payment-url="${escapeHtml(transaction.payment_url || '')}"
                ${canOpenPayment ? '' : 'disabled'}
              >
                ${escapeHtml(translate('admin.transactions.actions.open', 'Open payment'))}
              </button>
              <button
                class="admin-inline-btn admin-inline-btn--accent"
                type="button"
                data-transaction-action="simulate-success"
                data-order-id="${escapeHtml(transaction.order_id)}"
                ${canSimulate ? '' : 'disabled'}
              >
                ${escapeHtml(translate('admin.transactions.actions.simulate', 'Simulate'))}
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
    body.innerHTML = `<tr><td colspan="6" class="admin-empty">${translate(
      'admin.common.loading',
      'Memuat data...',
    )}</td></tr>`;
    return;
  }

  const users = adminState.overview?.recent_users || [];

  if (!users.length) {
    body.innerHTML = `<tr><td colspan="6" class="admin-empty">${translate(
      'admin.users.empty',
      'Belum ada user.',
    )}</tr>`;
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
              <span class="admin-badge admin-badge--info">${escapeHtml(getRoleLabel(user.role))}</span>
              ${
                user.game_uid_verified
                  ? `<span class="admin-badge admin-badge--success">${escapeHtml(
                      translate('admin.users.uid_verified', 'UID verified'),
                    )}</span>`
                  : `<span class="admin-badge admin-badge--warning">${escapeHtml(
                      translate('admin.users.uid_pending', 'UID pending'),
                    )}</span>`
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
                `${formatNumber(user.wallet_gems || 0)} ${translate('dashboard.stats.gems', 'diamond')}`,
              )}</span>
            </div>
          </td>
          <td>
            <span class="${
              user.is_active
                ? 'admin-badge admin-badge--success'
                : 'admin-badge admin-badge--danger'
            }">
              ${escapeHtml(
                user.is_active
                  ? translate('admin.users.status.active', 'Active')
                  : translate('admin.users.status.disabled', 'Disabled'),
              )}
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
                ${escapeHtml(translate('admin.users.actions.copy_email', 'Copy email'))}
              </button>
              <button
                class="admin-inline-btn ${user.is_active ? 'admin-inline-btn--danger' : 'admin-inline-btn--accent'}"
                type="button"
                data-user-action="toggle-active"
                data-user-id="${escapeHtml(user.id)}"
                ${isCurrentUser ? 'disabled' : ''}
              >
                ${escapeHtml(
                  user.is_active
                    ? translate('admin.users.actions.disable', 'Disable')
                    : translate('admin.users.actions.activate', 'Activate'),
                )}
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
    list.innerHTML = `<div class="admin-empty admin-empty--card">${translate(
      'admin.audit.empty',
      'Belum ada audit log.',
    )}</div>`;
    return;
  }

  list.innerHTML = logs
    .map((log) => {
      const changePreview = Object.keys(log.changes || {}).length
        ? escapeHtml(JSON.stringify(log.changes))
        : translate('admin.audit.no_details', 'Tanpa detail tambahan');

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
    loadMoreBtn.textContent = translate('admin.audit.load_more', 'Load More');
    loadMoreBtn.addEventListener('click', () => {
      loadMoreBtn.disabled = true;
      loadMoreBtn.textContent = translate('admin.audit.loading_more', 'Memuat...');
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
        ${escapeHtml(translate('admin.transactions.pagination.previous', 'Previous'))}
      </button>
      <span class="admin-pagination-text">
        ${escapeHtml(
          translate(
            'admin.transactions.pagination.summary',
            'Halaman {{current}} dari {{total}} ({{items}} item)',
            {
              current: currentPage,
              total: totalPages,
              items: totalItems,
            },
          ),
        )}
      </span>
      <button id="adminTxNext" class="admin-inline-btn" ${currentPage >= totalPages ? 'disabled' : ''}>
        ${escapeHtml(translate('admin.transactions.pagination.next', 'Next'))}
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
    setFeedback(
      'warning',
      translate('admin.feedback.reload_notice', 'Memuat ulang panel admin...'),
    );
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
    adminState.isLoading = false;
    adminState.hasLoadedOnce = true;
    renderOverview(currentUserId);
    renderTransactionView();
    setFeedback('success', translate('admin.feedback.ready', 'Panel admin aktif.'));
  } catch (error) {
    console.error(error);
    setFeedback('danger', translate('admin.feedback.load_failed', 'Panel admin gagal dimuat.'));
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
    body.innerHTML = `<tr><td colspan="6" class="admin-empty">${translate(
      'admin.transactions.loading',
      'Memuat transaksi...',
    )}</td></tr>`;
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
  } catch {
    setFeedback(
      'danger',
      translate('admin.transactions.load_failed', 'Gagal memuat daftar transaksi.'),
    );
  }
};

const fetchAuditLogs = async (page = 1) => {
  const list = document.getElementById('adminAuditList');

  if (page === 1 && list) {
    list.innerHTML = `<div class="admin-empty admin-empty--card">${translate(
      'admin.common.loading',
      'Memuat data...',
    )}</div>`;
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
  } catch {
    setFeedback('danger', translate('admin.audit.load_failed', 'Gagal memuat audit log.'));
  }
};

const copyText = async (value, successMessage) => {
  try {
    await navigator.clipboard.writeText(String(value || ''));
    setFeedback('success', successMessage);
  } catch (error) {
    console.error(error);
    setFeedback('danger', translate('admin.feedback.clipboard_failed', 'Clipboard gagal dipakai.'));
  }
};

const handleTransactionAction = async (event, _currentUserId) => {
  const button = event.target.closest('[data-transaction-action]');

  if (!button) {
    return;
  }

  const { transactionAction, orderId, paymentUrl } = button.dataset;

  if (transactionAction === 'copy-order') {
    await copyText(
      orderId,
      translate('admin.transactions.copy_success', 'Order {{orderId}} disalin.', { orderId }),
    );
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
    button.textContent = translate('admin.common.processing', 'Memproses...');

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

      setFeedback(
        'success',
        translate(
          'admin.transactions.simulate_success',
          'Order {{orderId}} diproses ke {{status}}.',
          {
            orderId,
            status: getStatusLabel(payload.status || ''),
          },
        ),
      );
      await fetchTransactions(adminState.transactionPagination.currentPage);
    } catch (error) {
      console.error(error);
      setFeedback(
        'danger',
        error.message || translate('admin.transactions.simulate_failed', 'Simulasi gagal.'),
      );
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
    await copyText(
      userEmail,
      translate('admin.users.copy_email_success', 'Email {{email}} disalin.', { email: userEmail }),
    );
    return;
  }

  if (userAction === 'toggle-active' && userId) {
    const originalText = button.textContent;
    button.disabled = true;
    button.textContent = translate('admin.common.processing', 'Memproses...');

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

      setFeedback(
        'success',
        payload.message || translate('admin.users.update_success', 'User diperbarui.'),
      );
      await fetchOverview(currentUserId); // Refreshing users is correct here
    } catch (error) {
      console.error(error);
      setFeedback(
        'danger',
        error.message || translate('admin.users.update_failed', 'User gagal diubah.'),
      );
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

  adminState.currentUserId = session.user.id;
  adminState.currentUsername = session.user.username;
  adminState.currentUserRole = session.user.role || 'user';

  renderWireframe();
  renderIdentityChip();

  bindEvents(session.user.id);
  renderOverview(session.user.id); // Renders loading states for non-transaction parts
  await Promise.all([fetchOverview(session.user.id), fetchTransactions(1), fetchAuditLogs(1)]);
};

document.addEventListener('app:language-changed', () => {
  if (!adminState.currentUserId) {
    return;
  }

  renderIdentityChip();
  renderOverview(adminState.currentUserId);
  renderTransactionView();
  renderAuditLogs();
});

document.addEventListener('DOMContentLoaded', () => {
  void initAdmin();
});
