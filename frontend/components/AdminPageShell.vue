<script setup>
import { computed, ref, onMounted } from 'vue';

const props = defineProps({
  shell: {
    type: Object,
    required: true,
  },
  language: {
    type: String,
    default: 'id',
  },
});

const adminState = ref({
  overview: null,
  transactions: [],
  transactionPagination: { currentPage: 1, totalPages: 1, totalItems: 0 },
  transactionFilter: 'all',
  auditLogs: [],
  isLoading: true,
  feedback: { tone: '', message: '' },
  error: null,
});

const ADMIN_API_URL = '/api/v1/admin';

const formatDateTime = (value) => {
  if (!value) return '-';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat(props.language === 'id' ? 'id-ID' : 'en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
};

const formatNumber = (value) => {
  if (value == null) return '0';
  return Number(value).toLocaleString(props.language === 'id' ? 'id-ID' : 'en-US');
};

const formatCurrency = (value, currency = 'IDR') => {
  if (value == null) return currency === 'IDR' ? 'Rp 0' : '0';
  const num = Number(value);
  return currency === 'IDR' ? `Rp ${num.toLocaleString('id-ID')}` : `${num.toLocaleString('en-US')} ${currency}`;
};

const getStatusBadgeClass = (status) => {
  switch (status) {
    case 'success': case 'paid': case 'granting': return 'admin-badge admin-badge--success';
    case 'needs_manual_review': case 'pending': return 'admin-badge admin-badge--warning';
    case 'failed': case 'cancelled': case 'expired': return 'admin-badge admin-badge--danger';
    default: return 'admin-badge admin-badge--info';
  }
};

const getStatusLabel = (status) => {
  const map = { pending: 'Pending', paid: 'Paid', granting: 'Granting', success: 'Success', failed: 'Failed', cancelled: 'Cancelled', expired: 'Expired', needs_manual_review: 'Manual review' };
  return map[status] || status || '-';
};

const stats = computed(() => adminState.value.overview?.stats || {});
const recentUsers = computed(() => adminState.value.overview?.recent_users || []);
const recentTransactions = computed(() => adminState.value.overview?.recent_transactions || []);
const recentAuditLogs = computed(() => adminState.value.overview?.recent_audit_logs || []);
const filteredTransactions = computed(() => {
  const txs = adminState.value.transactions;
  if (adminState.value.transactionFilter === 'all') return txs;
  return txs.filter((tx) => tx.status === adminState.value.transactionFilter);
});

const setFeedback = (tone, message) => {
  adminState.value.feedback = { tone, message };
  if (message) setTimeout(() => { adminState.value.feedback = { tone: '', message: '' }; }, 4000);
};

const fetchOverview = async () => {
  try {
    const response = await fetch(`${ADMIN_API_URL}/overview`, { credentials: 'include' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    adminState.value.overview = data;
    adminState.value.canSimulateSuccess = Boolean(data.actions?.can_simulate_success);
  } catch (error) {
    console.error('[AdminPageShell] fetchOverview error:', error);
    adminState.value.error = error.message;
  }
};

const fetchTransactions = async (page = 1) => {
  try {
    const url = new URL(`${ADMIN_API_URL}/transactions`, window.location.origin);
    url.searchParams.set('page', page);
    if (adminState.value.transactionFilter !== 'all') url.searchParams.set('status', adminState.value.transactionFilter);
    const response = await fetch(url.toString(), { credentials: 'include' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    adminState.value.transactions = data.transactions;
    adminState.value.transactionPagination = data.pagination;
  } catch (error) {
    console.error('[AdminPageShell] fetchTransactions error:', error);
  }
};

const fetchAuditLogs = async (page = 1) => {
  try {
    const url = new URL(`${ADMIN_API_URL}/audit-logs`, window.location.origin);
    url.searchParams.set('page', page);
    const response = await fetch(url.toString(), { credentials: 'include' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const data = await response.json();
    adminState.value.auditLogs = data.audit_logs;
  } catch (error) {
    console.error('[AdminPageShell] fetchAuditLogs error:', error);
  }
};

const loadAllData = async () => {
  adminState.value.isLoading = true;
  adminState.value.error = null;
  try {
    await Promise.all([fetchOverview(), fetchTransactions(1), fetchAuditLogs(1)]);
  } finally {
    // Ensure skeleton is visible for at least 1 second
    await new Promise(resolve => setTimeout(resolve, 1000));
    adminState.value.isLoading = false;
  }
};

const refreshData = async () => { await loadAllData(); };
const filterTransactions = (status) => { adminState.value.transactionFilter = status; fetchTransactions(1); };

const copyText = async (value) => {
  try { await navigator.clipboard.writeText(String(value)); } catch (error) { console.error(error); }
};

const simulateSuccess = async (orderId, button) => {
  const originalText = button.textContent;
  button.disabled = true;
  try {
    const response = await fetch(`${ADMIN_API_URL}/transactions/${encodeURIComponent(orderId)}/simulate-success`, { method: 'POST', credentials: 'include' });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload?.error || 'Failed');
    await loadAllData();
  } catch (error) { console.error(error); }
  finally { button.disabled = false; button.textContent = originalText; }
};

const toggleUserActive = async (userId, button, currentUserId) => {
  if (Number(userId) === Number(currentUserId)) return;
  const originalText = button.textContent;
  button.disabled = true;
  try {
    const response = await fetch(`${ADMIN_API_URL}/users/${encodeURIComponent(userId)}/toggle-active`, { method: 'POST', credentials: 'include' });
    await response.json();
    await loadAllData();
  } catch (error) { console.error(error); }
  finally { button.disabled = false; button.textContent = originalText; }
};

const openPaymentUrl = (url) => { if (url) window.open(url, '_blank', 'noopener,noreferrer'); };

onMounted(() => { loadAllData(); });

// Expose for debugging
window.__adminState = adminState;
</script>

<template>
  <section class="admin-shell" data-admin-shell>
    <!-- Feedback Banner -->
    <div v-if="feedback.message" class="status-banner" :class="`status-${feedback.tone}`">{{ feedback.message }}</div>

    <!-- Error State -->
    <div v-if="adminState.error && !adminState.isLoading" class="admin-error">
      <p>Gagal memuat data: {{ adminState.error }}</p>
      <button class="admin-inline-btn" @click="loadAllData">Coba Lagi</button>
    </div>

    <!-- Skeleton Loading -->
    <div v-else-if="adminState.isLoading" class="admin-skeleton-view">
      <!-- Header Skeleton -->
      <div class="admin-skeleton-header">
        <div class="skeleton-line w-48 h-7 rounded-lg"></div>
        <div class="skeleton-line w-64 h-4 rounded-lg"></div>
        <div class="skeleton-chip"></div>
        <div class="skeleton-btn"></div>
      </div>

      <!-- Stats Skeleton -->
      <div class="admin-skeleton-stats">
        <div v-for="i in 6" :key="i" class="skeleton-stat-card">
          <div class="skeleton-line w-16 h-3 rounded-md"></div>
          <div class="skeleton-line w-12 h-5 rounded-md mt-1"></div>
        </div>
      </div>

      <!-- Grid Skeleton -->
      <div class="admin-skeleton-grid">
        <div class="skeleton-panel">
          <div class="skeleton-line w-32 h-5 rounded-md"></div>
          <div class="skeleton-table">
            <div v-for="i in 5" :key="i" class="skeleton-table-row">
              <div class="skeleton-line w-20 h-3 rounded"></div>
              <div class="skeleton-line w-16 h-3 rounded"></div>
              <div class="skeleton-line w-14 h-3 rounded"></div>
              <div class="skeleton-line w-18 h-3 rounded"></div>
              <div class="skeleton-line w-12 h-3 rounded"></div>
            </div>
          </div>
        </div>
        <div class="skeleton-panel">
          <div class="skeleton-line w-32 h-5 rounded-md"></div>
          <div class="skeleton-filter-row">
            <div v-for="i in 5" :key="i" class="skeleton-filter-btn"></div>
          </div>
          <div class="skeleton-table">
            <div v-for="i in 4" :key="i" class="skeleton-table-row">
              <div class="skeleton-line w-24 h-3 rounded"></div>
              <div class="skeleton-line w-16 h-3 rounded"></div>
              <div class="skeleton-line w-14 h-3 rounded"></div>
              <div class="skeleton-line w-18 h-3 rounded"></div>
              <div class="skeleton-line w-12 h-3 rounded"></div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Content -->
    <template v-else>
      <!-- Header: Title + Identity + Actions -->
      <header class="admin-header">
        <div class="admin-header-main">
          <h2 class="admin-title">{{ shell.title?.id || shell.title || 'Panel Admin' }}</h2>
          <p class="admin-subtitle">{{ shell.subtitle?.id || shell.subtitle || 'Monitor user, order, wallet, dan audit log.' }}</p>
          <div class="admin-identity-row">
            <span class="admin-chip"><i class="fa-solid fa-shield-halved"></i> Admin</span>
            <span v-if="shell.mockMode" class="admin-chip admin-chip--mock"><i class="fa-solid fa-flask"></i> Mock</span>
          </div>
        </div>
        <button class="admin-inline-btn" @click="refreshData"><i class="fa-solid fa-rotate"></i> Refresh</button>
      </header>

      <!-- Stats: 6 cards horizontal -->
      <div class="admin-summary-grid">
        <div class="admin-stat-card" v-for="(item, key) in [
          { label: language === 'id' ? 'Total User' : 'Total Users', value: formatNumber(stats.total_users) },
          { label: language === 'id' ? 'Aktif' : 'Active', value: formatNumber(stats.active_users) },
          { label: 'UID Verified', value: formatNumber(stats.uid_verified_users) },
          { label: language === 'id' ? 'Pending' : 'Pending', value: formatNumber(stats.pending_orders) },
          { label: language === 'id' ? 'Manual Review' : 'Manual Review', value: formatNumber(stats.manual_review_orders) },
          { label: language === 'id' ? 'Volume Bayar' : 'Paid Volume', value: formatCurrency(stats.paid_volume) },
        ]" :key="item.label">
          <span class="admin-stat-label">{{ item.label }}</span>
          <span class="admin-stat-value">{{ item.value }}</span>
        </div>
      </div>

      <!-- Dual Grid: Users (left) + Transactions (right) -->
      <div class="admin-dual-grid">
        <!-- Users Panel -->
        <div class="admin-panel">
          <div class="admin-panel-header">
            <h3 class="admin-panel-title">{{ language === 'id' ? 'User Terbaru' : 'Recent Users' }}</h3>
          </div>
          <div class="admin-table-shell">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>{{ language === 'id' ? 'User' : 'User' }}</th>
                  <th>{{ language === 'id' ? 'Status' : 'Status' }}</th>
                  <th>{{ language === 'id' ? 'UID' : 'UID' }}</th>
                  <th>{{ language === 'id' ? 'Wallet' : 'Wallet' }}</th>
                  <th>{{ language === 'id' ? 'Akun' : 'Account' }}</th>
                  <th>{{ language === 'id' ? 'Aksi' : 'Actions' }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="user in recentUsers" :key="user.id">
                  <td><div class="admin-user-title"><strong>{{ user.username }}</strong><span>{{ user.email }}</span></div></td>
                  <td>
                    <div class="admin-badge-row">
                      <span class="admin-badge admin-badge--info">{{ user.role === 'admin' ? 'Admin' : 'User' }}</span>
                      <span v-if="user.game_uid_verified" class="admin-badge admin-badge--success">UID ✓</span>
                      <span v-else class="admin-badge admin-badge--warning">UID ⏳</span>
                    </div>
                  </td>
                  <td><div class="admin-user-title"><strong>{{ user.game_uid || '-' }}</strong><span>{{ formatDateTime(user.created_at) }}</span></div></td>
                  <td><div class="admin-user-title"><strong>{{ formatCurrency(user.wallet_balance, user.wallet_currency) }}</strong><span>{{ formatNumber(user.wallet_gems) }} gems</span></div></td>
                  <td><span :class="['admin-badge', user.is_active ? 'admin-badge--success' : 'admin-badge--danger']">{{ user.is_active ? (language === 'id' ? 'Aktif' : 'Active') : (language === 'id' ? 'Nonaktif' : 'Disabled') }}</span></td>
                  <td>
                    <div class="admin-action-row">
                      <button class="admin-inline-btn" @click="copyText(user.email)">{{ language === 'id' ? 'Copy' : 'Copy' }}</button>
                      <button class="admin-inline-btn" :class="user.is_active ? 'admin-inline-btn--danger' : 'admin-inline-btn--accent'" :disabled="user.id === shell.currentUserId" @click="toggleUserActive(user.id, $event.target, shell.currentUserId)">{{ user.is_active ? 'Disable' : 'Active' }}</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Transactions Panel -->
        <div class="admin-panel">
          <div class="admin-panel-header">
            <h3 class="admin-panel-title">{{ language === 'id' ? 'Transaksi' : 'Transactions' }}</h3>
            <div class="admin-filter-row">
              <button v-for="status in ['all', 'pending', 'paid', 'success', 'failed']" :key="status" class="admin-filter-btn" :class="{ active: adminState.transactionFilter === status }" @click="filterTransactions(status)">
                {{ status === 'all' ? (language === 'id' ? 'Semua' : 'All') : getStatusLabel(status) }}
              </button>
            </div>
          </div>
          <div class="admin-table-shell">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>{{ language === 'id' ? 'Order' : 'Order' }}</th>
                  <th>{{ language === 'id' ? 'User' : 'User' }}</th>
                  <th>{{ language === 'id' ? 'Status' : 'Status' }}</th>
                  <th>{{ language === 'id' ? 'Jumlah' : 'Amount' }}</th>
                  <th>{{ language === 'id' ? 'UID Game' : 'Game UID' }}</th>
                  <th>{{ language === 'id' ? 'Aksi' : 'Actions' }}</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="tx in filteredTransactions.slice(0, 5)" :key="tx.order_id">
                  <td><div class="admin-order-title"><strong>{{ tx.order_id }}</strong><span>{{ formatDateTime(tx.created_at) }}</span></div></td>
                  <td><div class="admin-user-title"><strong>{{ tx.username || '-' }}</strong><span>{{ tx.email || '-' }}</span></div></td>
                  <td><div class="admin-badge-row"><span :class="getStatusBadgeClass(tx.status)">{{ getStatusLabel(tx.status) }}</span><span :class="getStatusBadgeClass(tx.grant_status || 'info')">{{ tx.grant_status ? `Grant ${tx.grant_status}` : 'Grant -' }}</span></div></td>
                  <td><div class="admin-user-title"><strong>{{ formatCurrency(tx.amount, tx.currency) }}</strong><span>{{ tx.payment_method || '-' }}</span></div></td>
                  <td><div class="admin-user-title"><strong>{{ tx.game_uid || '-' }}</strong><span>{{ tx.product_name || '-' }}</span></div></td>
                  <td>
                    <div class="admin-action-row">
                      <button class="admin-inline-btn" @click="copyText(tx.order_id)">Copy</button>
                      <button v-if="tx.payment_url" class="admin-inline-btn admin-inline-btn--secondary" @click="openPaymentUrl(tx.payment_url)">Open</button>
                      <button v-if="tx.mock_mode && ['pending', 'paid', 'granting'].includes(tx.status)" class="admin-inline-btn admin-inline-btn--accent" @click="simulateSuccess(tx.order_id, $event.target)">Simulate</button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Audit Log: Bottom strip -->
      <div class="admin-audit-strip">
        <div class="admin-panel-header">
          <h3 class="admin-panel-title">{{ language === 'id' ? 'Audit Log' : 'Audit Log' }}</h3>
        </div>
        <div class="admin-audit-list">
          <article v-for="log in recentAuditLogs.slice(0, 4)" :key="log.id" class="admin-audit-item">
            <div class="admin-audit-top">
              <strong>{{ log.action }}</strong>
              <span class="admin-audit-meta">{{ formatDateTime(log.created_at) }}</span>
            </div>
            <div class="admin-muted">{{ log.username || 'system' }} · {{ log.entity_type || '-' }} · {{ log.entity_id || '-' }}</div>
            <code v-if="Object.keys(log.changes).length" class="admin-code">{{ JSON.stringify(log.changes) }}</code>
            <code v-else class="admin-code">{{ language === 'id' ? 'Tanpa detail' : 'No details' }}</code>
          </article>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
/* Shell */
.admin-shell {
  position: relative;
  z-index: 1;
  padding-top: 16px;
  padding-bottom: 24px;
  display: grid;
  gap: 16px;
  max-width: 1400px;
  margin: 0 auto;
  min-height: calc(100vh - 220px);
}

/* Error */
.admin-error {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 40px 20px;
  color: rgba(215, 240, 255, 0.7);
}

/* Feedback */
.status-banner {
  position: fixed;
  top: 68px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 100;
  padding: 8px 20px;
  border-radius: 12px;
  font-size: 0.85rem;
  font-weight: 600;
  animation: fadeInDown 0.3s ease;
}
.status-success { background: rgba(26, 64, 30, 0.92); color: #dfffd0; border: 1px solid rgba(102, 187, 106, 0.4); }
.status-danger { background: rgba(72, 20, 20, 0.92); color: #ffd7d5; border: 1px solid rgba(239, 83, 80, 0.4); }
.status-warning { background: rgba(66, 46, 8, 0.92); color: #fff0c4; border: 1px solid rgba(255, 179, 0, 0.4); }
@keyframes fadeInDown { from { opacity: 0; transform: translate(-50%, -10px); } to { opacity: 1; transform: translate(-50%, 0); } }

/* Header */
.admin-header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
}
.admin-header-main { display: grid; gap: 10px; }
.admin-title {
  font-family: var(--font-display, Fredoka, sans-serif);
  font-size: 1.6rem;
  font-weight: 800;
  color: #fff7d6;
  margin: 0;
  line-height: 1.2;
}
.admin-subtitle {
  max-width: 560px;
  color: rgba(215, 240, 255, 0.8);
  font-size: 0.92rem;
  line-height: 1.5;
  margin: 0;
}
.admin-identity-row { display: flex; flex-wrap: wrap; gap: 8px; }
.admin-chip {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 6px 12px; border-radius: 999px;
  border: 2px solid rgba(78, 209, 250, 0.18);
  background: rgba(11, 21, 33, 0.84);
  color: #fff7d6; font-size: 0.82rem; font-weight: 700;
}
.admin-chip--mock { border-color: rgba(150, 241, 62, 0.3); background: rgba(39, 64, 25, 0.6); }

/* Stats Grid */
.admin-summary-grid {
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 10px;
}
.admin-stat-card {
  padding: 12px 14px;
  border-radius: 14px;
  border: 2px solid rgba(255, 255, 255, 0.07);
  background: rgba(9, 16, 24, 0.55);
  display: grid;
  gap: 4px;
}
.admin-stat-label { font-size: 0.72rem; color: rgba(215, 240, 255, 0.6); text-transform: uppercase; letter-spacing: 0.06em; font-weight: 600; }
.admin-stat-value { font-size: 1.15rem; font-weight: 800; color: #fff7d6; font-family: var(--font-display, Fredoka, sans-serif); }

/* Dual Grid */
.admin-dual-grid {
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  gap: 16px;
  min-height: 0;
}
.admin-panel {
  display: grid;
  gap: 10px;
  min-height: 0;
}
.admin-panel-header { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; }
.admin-panel-title { font-size: 0.95rem; font-weight: 800; color: #fff7d6; margin: 0; font-family: var(--font-display, Fredoka, sans-serif); }

/* Filter */
.admin-filter-row { display: flex; flex-wrap: wrap; gap: 6px; }
.admin-filter-btn {
  min-height: 32px; padding: 6px 12px; border-radius: 12px;
  border: 2px solid rgba(78, 209, 250, 0.2);
  background: rgba(12, 22, 34, 0.7);
  color: #d7f0ff; font-size: 0.78rem; font-weight: 700; cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.admin-filter-btn:hover { transform: translateY(-1px); }
.admin-filter-btn.active { border-color: rgba(150, 241, 62, 0.5); background: rgba(39, 64, 25, 0.7); color: #efffd2; }

/* Table */
.admin-table-shell {
  overflow-x: auto;
  border-radius: 14px;
  border: 2px solid rgba(255, 255, 255, 0.06);
  background: rgba(9, 16, 24, 0.45);
}
.admin-table { width: 100%; border-collapse: collapse; }
.admin-table th, .admin-table td { padding: 10px 10px; text-align: left; vertical-align: top; border-bottom: 1px solid rgba(255, 255, 255, 0.06); font-size: 0.84rem; }
.admin-table th { font-size: 0.7rem; letter-spacing: 0.05em; text-transform: uppercase; color: #8fdfff; background: rgba(7, 13, 20, 0.9); position: sticky; top: 0; }
.admin-table tbody tr:hover { background: rgba(255, 255, 255, 0.025); }
.admin-user-title, .admin-order-title { display: grid; gap: 1px; }
.admin-user-title strong, .admin-order-title strong { color: #fff7d6; font-weight: 700; }
.admin-user-title span, .admin-order-title span { color: rgba(215, 240, 255, 0.65); font-size: 0.78rem; }

/* Badges */
.admin-badge-row, .admin-action-row { display: flex; flex-wrap: wrap; gap: 6px; }
.admin-badge {
  display: inline-flex; align-items: center; gap: 4px;
  padding: 4px 8px; border-radius: 999px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  background: rgba(11, 21, 33, 0.86);
  font-size: 0.75rem; font-weight: 700;
}
.admin-badge--success { color: #dfffd0; border-color: rgba(102, 187, 106, 0.3); background: rgba(26, 64, 30, 0.8); }
.admin-badge--warning { color: #fff0c4; border-color: rgba(255, 179, 0, 0.32); background: rgba(66, 46, 8, 0.8); }
.admin-badge--danger { color: #ffd7d5; border-color: rgba(239, 83, 80, 0.32); background: rgba(72, 20, 20, 0.82); }
.admin-badge--info { color: #d7f0ff; border-color: rgba(78, 209, 250, 0.26); background: rgba(16, 41, 61, 0.84); }

/* Buttons */
.admin-inline-btn {
  min-height: 30px; padding: 6px 10px; border-radius: 10px;
  border: 2px solid rgba(11, 21, 32, 0.86);
  background: rgba(18, 31, 48, 0.96);
  color: #fff; font-size: 0.78rem; font-weight: 700; cursor: pointer;
  transition: transform 0.15s, filter 0.15s;
}
.admin-inline-btn:hover { transform: translateY(-1px); filter: brightness(1.04); }
.admin-inline-btn:disabled { opacity: 0.5; cursor: not-allowed; transform: none; }
.admin-inline-btn--secondary { background: linear-gradient(180deg, #4ed1fa 0%, #2196f3 100%); color: #0a1520; }
.admin-inline-btn--accent { background: linear-gradient(180deg, #ffd95b 0%, #f59e0b 100%); color: #241500; }
.admin-inline-btn--danger { background: linear-gradient(180deg, #ef4444 0%, #b91c1c 100%); color: #fff; }

/* Audit Strip */
.admin-audit-strip { display: grid; gap: 10px; }
.admin-audit-list { display: grid; gap: 8px; }
.admin-audit-item {
  padding: 10px 14px; border-radius: 14px;
  border: 2px solid rgba(255, 255, 255, 0.06);
  background: rgba(10, 17, 26, 0.7);
}
.admin-audit-top { display: flex; align-items: center; justify-content: space-between; gap: 10px; margin-bottom: 4px; }
.admin-audit-top strong { color: #fff7d6; font-size: 0.85rem; }
.admin-audit-meta { font-size: 0.8rem; color: rgba(215, 240, 255, 0.65); }
.admin-muted { font-size: 0.82rem; color: rgba(215, 240, 255, 0.65); }
.admin-code { font-size: 0.78rem; color: rgba(215, 240, 255, 0.65); display: block; margin-top: 6px; padding: 6px 8px; border-radius: 10px; background: rgba(255, 255, 255, 0.03); }

/* Skeleton */
.admin-skeleton-view { display: grid; gap: 16px; }
.admin-skeleton-header { display: grid; gap: 8px; padding: 12px 0; }
.admin-skeleton-stats { display: grid; grid-template-columns: repeat(6, 1fr); gap: 10px; }
.admin-skeleton-grid { display: grid; grid-template-columns: 1.15fr 0.85fr; gap: 16px; }
.skeleton-line { background: linear-gradient(90deg, rgba(78, 209, 250, 0.12) 25%, rgba(78, 209, 250, 0.22) 50%, rgba(78, 209, 250, 0.12) 75%); background-size: 200% 100%; animation: skeletonPulse 1.5s ease-in-out infinite; }
@keyframes skeletonPulse { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
.skeleton-chip { width: 80px; height: 32px; border-radius: 999px; }
.skeleton-btn { width: 72px; height: 34px; border-radius: 10px; }
.skeleton-stat-card { padding: 10px 12px; border-radius: 14px; border: 2px solid rgba(255, 255, 255, 0.06); background: rgba(9, 16, 24, 0.45); }
.skeleton-panel { padding: 12px; border-radius: 14px; border: 2px solid rgba(255, 255, 255, 0.06); background: rgba(9, 16, 24, 0.45); }
.skeleton-table { margin-top: 10px; }
.skeleton-table-row { display: flex; gap: 8px; padding: 8px 0; border-bottom: 1px solid rgba(255, 255, 255, 0.04); }
.skeleton-filter-row { display: flex; gap: 6px; flex-wrap: wrap; }
.skeleton-filter-btn { width: 56px; height: 30px; border-radius: 10px; }

/* Responsive */
@media (max-width: 1180px) {
  .admin-summary-grid { grid-template-columns: repeat(3, 1fr); }
  .admin-dual-grid { grid-template-columns: 1fr; }
  .admin-skeleton-grid { grid-template-columns: 1fr; }
}
@media (max-width: 720px) {
  .admin-summary-grid { grid-template-columns: repeat(2, 1fr); }
  .admin-title { font-size: 1.3rem; }
  .admin-table th, .admin-table td { padding: 8px 6px; font-size: 0.78rem; }
  .admin-skeleton-stats { grid-template-columns: repeat(2, 1fr); }
}
</style>
