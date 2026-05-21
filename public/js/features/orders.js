// Orders Page JavaScript

(function () {
  'use strict';

  // State management
  let currentPage = 1;
  const itemsPerPage = 10;
  let totalOrders = 0;
  let currentFilter = '';
  let currentSearch = '';

  // Summary stats
  let orderStats = {
    total: 0,
    pending: 0,
    success: 0,
    failed: 0,
  };

  // DOM Elements
  const ordersContainer = document.getElementById('ordersContainer');
  const loadingState = document.getElementById('loadingState');
  const emptyState = document.getElementById('emptyState');
  const errorState = document.getElementById('errorState');
  const errorMessage = document.getElementById('errorMessage');
  const ordersList = document.getElementById('ordersList');
  const statusFilter = document.getElementById('statusFilter');
  const searchInput = document.getElementById('searchInput');
  const refreshBtn = document.getElementById('refreshBtn');
  const retryBtn = document.getElementById('retryBtn');
  const paginationControls = document.getElementById('paginationControls');
  const prevPageBtn = document.getElementById('prevPage');
  const nextPageBtn = document.getElementById('nextPage');
  const pageInfo = document.getElementById('pageInfo');

  // Summary elements
  const totalOrdersEl = document.getElementById('totalOrders');
  const pendingOrdersEl = document.getElementById('pendingOrders');
  const successOrdersEl = document.getElementById('successOrders');
  const failedOrdersEl = document.getElementById('failedOrders');

  // Sidebar elements
  const sidebarSuccess = document.getElementById('sidebarSuccess');
  const sidebarPending = document.getElementById('sidebarPending');
  const sidebarCreated = document.getElementById('sidebarCreated');
  const sidebarFailed = document.getElementById('sidebarFailed');

  // API Functions
  async function fetchOrders(page = 1, filter = '', search = '') {
    try {
      showLoading();

      const token = window.authSession?.getAccessToken();
      if (!token) {
        window.location.href = '/login?redirect=/orders';
        return;
      }

      const params = new URLSearchParams({
        limit: itemsPerPage,
        offset: (page - 1) * itemsPerPage,
      });

      if (filter) {
        params.append('status', filter);
      }

      const response = await fetch(`/api/v1/topup/orders?${params.toString()}`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        if (response.status === 401) {
          window.authSession?.clear();
          window.location.href = '/login?redirect=/orders';
          return;
        }
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch orders');
      }

      // Calculate stats
      orderStats.total = data.pagination.total;
      calculateStats(data.data);
      updateSummaryCards();
      updateSidebarStats();

      // Filter by search
      let filteredOrders = data.data;
      if (search) {
        filteredOrders = filterOrdersBySearch(data.data, search);
      }

      totalOrders = filteredOrders.length;
      renderOrders(filteredOrders);
      updatePagination(page, { total: data.pagination.total });
    } catch (error) {
      console.error('Error fetching orders:', error);
      showError(error.message);
    }
  }

  function calculateStats(orders) {
    orderStats.pending = orders.filter((o) => o.status === 'pending' || o.status === 'paid').length;
    orderStats.success = orders.filter((o) => o.status === 'success').length;
    orderStats.failed = orders.filter(
      (o) => o.status === 'failed' || o.status === 'cancelled',
    ).length;
  }

  function filterOrdersBySearch(orders, search) {
    const searchText = search.toLowerCase();
    return orders.filter((order) => {
      return (
        order.transaction_id?.toLowerCase().includes(searchText) ||
        order.product_id?.toLowerCase().includes(searchText) ||
        order.uid?.toLowerCase().includes(searchText)
      );
    });
  }

  function updateSummaryCards() {
    if (totalOrdersEl) totalOrdersEl.textContent = orderStats.total;
    if (pendingOrdersEl) pendingOrdersEl.textContent = orderStats.pending;
    if (successOrdersEl) successOrdersEl.textContent = orderStats.success;
    if (failedOrdersEl) failedOrdersEl.textContent = orderStats.failed;
  }

  function updateSidebarStats() {
    if (sidebarSuccess) sidebarSuccess.textContent = orderStats.success;
    if (sidebarPending) sidebarPending.textContent = orderStats.pending;
    if (sidebarCreated) sidebarCreated.textContent = orderStats.pending;
    if (sidebarFailed) sidebarFailed.textContent = orderStats.failed;
  }

  // Render Functions
  function renderOrders(orders) {
    hideAllStates();

    if (!orders || orders.length === 0) {
      showEmpty();
      return;
    }

    ordersList.innerHTML = orders.map((order) => createOrderCard(order)).join('');
    ordersList.classList.remove('hidden');
  }

  function createOrderCard(order) {
    const date = new Date(order.createdAt);
    const formattedDate = date.toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    const statusClass = `status-${order.order_state}`;
    const statusText = getStatusText(order.order_state);
    const statusIcon = getStatusIcon(order.order_state);
    const amount = formatCurrency(order.amount, order.currency);

    return `
      <div class="order-card" data-order-id="${order.order_id}">
        <div class="order-card-header">
          <div class="order-game-name">${escapeHtml(getProductName(order.product_id))}</div>
          <div class="order-amount">${amount}</div>
        </div>
        <div class="order-card-body">
          <div class="order-detail">
            <i class="fa-solid fa-calendar"></i>
            <span class="order-detail-label">Date:</span>
            <span class="order-detail-value">${formattedDate}</span>
          </div>
          <div class="order-detail">
            <i class="fa-solid fa-user"></i>
            <span class="order-detail-label">UID:</span>
            <span class="order-detail-value">${escapeHtml(order.uid || '-')}</span>
          </div>
          <div class="order-detail">
            <i class="fa-solid fa-hashtag"></i>
            <span class="order-detail-label">Order ID:</span>
            <span class="order-detail-value">${escapeHtml(order.transaction_id || '-')}</span>
          </div>
          <div class="order-detail">
            <i class="fa-solid fa-gem"></i>
            <span class="order-detail-label">Status:</span>
            <span class="order-detail-value">${statusText}</span>
          </div>
        </div>
        <div class="order-card-footer">
          <span class="order-status-badge ${statusClass}">
            <i class="fa-solid ${statusIcon}"></i>
            ${statusText}
          </span>
        </div>
      </div>
    `;
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function getStatusText(status) {
    const statusMap = {
      pending: 'Pending',
      paid: 'Paid',
      granting: 'Granting',
      success: 'Success',
      failed: 'Failed',
      cancelled: 'Cancelled',
      needs_manual_review: 'Review',
      expired: 'Expired',
    };
    return statusMap[status] || status;
  }

  function getStatusIcon(status) {
    const iconMap = {
      pending: 'fa-clock',
      paid: 'fa-check',
      success: 'fa-circle-check',
      failed: 'fa-circle-xmark',
      cancelled: 'fa-ban',
      granting: 'fa-spinner fa-spin',
      needs_manual_review: 'fa-triangle-exclamation',
      expired: 'fa-clock-rotate-left',
    };
    return iconMap[status] || 'fa-question-circle';
  }

  function getProductName(productId) {
    const productMap = {
      gems_small: 'Gems Small',
      gems_standard: 'Gems Standard',
      gems_big: 'Gems Big',
      gems_mega: 'Gems Mega',
      starter_bundle: 'Starter Bundle',
      progress_bundle: 'Progress Bundle',
      cosmetic_bundle: 'Cosmetic Bundle',
    };
    return productMap[productId] || productId;
  }

  function formatCurrency(amount, currency = 'IDR') {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: currency,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  }

  // UI State Management
  function showLoading() {
    hideAllStates();
    loadingState.classList.remove('hidden');
    if (refreshBtn) refreshBtn.classList.add('loading');
  }

  function showEmpty() {
    hideAllStates();
    emptyState.classList.remove('hidden');
    if (refreshBtn) refreshBtn.classList.remove('loading');
  }

  function showError(message) {
    hideAllStates();
    if (errorMessage) errorMessage.textContent = message;
    errorState.classList.remove('hidden');
    if (refreshBtn) refreshBtn.classList.remove('loading');
  }

  function hideAllStates() {
    if (loadingState) loadingState.classList.add('hidden');
    if (emptyState) emptyState.classList.add('hidden');
    if (errorState) errorState.classList.add('hidden');
    if (ordersList) ordersList.classList.add('hidden');
  }

  function updatePagination(page, pagination) {
    currentPage = page;
    const totalPages = Math.ceil(pagination.total / itemsPerPage) || 1;

    if (pageInfo) pageInfo.textContent = `${page} / ${totalPages}`;
    if (prevPageBtn) prevPageBtn.disabled = page <= 1;
    if (nextPageBtn) nextPageBtn.disabled = page >= totalPages;

    if (paginationControls) {
      if (totalPages > 1) {
        paginationControls.classList.remove('hidden');
      } else {
        paginationControls.classList.add('hidden');
      }
    }
  }

  // Event Handlers
  function handleRefresh() {
    fetchOrders(currentPage, currentFilter, currentSearch);
  }

  function handleRetry() {
    fetchOrders(currentPage, currentFilter, currentSearch);
  }

  function handleFilterChange(e) {
    currentFilter = e.target.value;
    currentPage = 1;
    fetchOrders(currentPage, currentFilter, currentSearch);
  }

  function handleSearch(e) {
    currentSearch = e.target.value;
    currentPage = 1;
    fetchOrders(currentPage, currentFilter, currentSearch);
  }

  function handlePrevPage() {
    if (currentPage > 1) {
      fetchOrders(currentPage - 1, currentFilter, currentSearch);
    }
  }

  function handleNextPage() {
    const totalPages = Math.ceil(totalOrders / itemsPerPage);
    if (currentPage < totalPages) {
      fetchOrders(currentPage + 1, currentFilter, currentSearch);
    }
  }

  // Initialize
  function init() {
    // Check authentication
    const token = window.authSession?.getAccessToken();
    if (!token) {
      window.location.href = '/login?redirect=/orders';
      return;
    }

    // Add event listeners
    if (refreshBtn) refreshBtn.addEventListener('click', handleRefresh);
    if (retryBtn) retryBtn.addEventListener('click', handleRetry);
    if (statusFilter) statusFilter.addEventListener('change', handleFilterChange);
    if (searchInput) {
      let searchTimeout;
      searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => handleSearch(e), 500);
      });
    }
    if (prevPageBtn) prevPageBtn.addEventListener('click', handlePrevPage);
    if (nextPageBtn) nextPageBtn.addEventListener('click', handleNextPage);

    // Initial load
    fetchOrders(currentPage, currentFilter, currentSearch);
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
