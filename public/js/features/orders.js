// Orders Page JavaScript

(function () {
  'use strict';

  // State management
  let currentPage = 1;
  const itemsPerPage = 20;
  let totalOrders = 0;
  let currentFilter = '';

  // DOM Elements
  const ordersContainer = document.getElementById('ordersContainer');
  const loadingState = document.getElementById('loadingState');
  const emptyState = document.getElementById('emptyState');
  const errorState = document.getElementById('errorState');
  const errorMessage = document.getElementById('errorMessage');
  const ordersList = document.getElementById('ordersList');
  const statusFilter = document.getElementById('statusFilter');
  const refreshBtn = document.getElementById('refreshBtn');
  const retryBtn = document.getElementById('retryBtn');
  const paginationControls = document.getElementById('paginationControls');
  const prevPageBtn = document.getElementById('prevPage');
  const nextPageBtn = document.getElementById('nextPage');
  const pageInfo = document.getElementById('pageInfo');

  // API Functions
  async function fetchOrders(page = 1, filter = '') {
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
          localStorage.removeItem('auth_token');
          window.location.href = '/login?redirect=/orders';
          return;
        }
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }

      const data = await response.json();

      if (!data.success) {
        throw new Error(data.error || 'Failed to fetch orders');
      }

      totalOrders = data.pagination.total;
      renderOrders(data.data);
      updatePagination(page, data.pagination);
    } catch (error) {
      console.error('Error fetching orders:', error);
      showError(error.message);
    }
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

    return `
      <div class="order-card" data-order-id="${order.order_id}">
        <div class="order-header">
          <div class="order-id-section">
            <div class="order-id-label">Order ID</div>
            <div class="order-id">${order.order_id}</div>
          </div>
          <span class="order-status-badge ${statusClass}">${statusText}</span>
        </div>
        <div class="order-details">
          <div class="order-detail-item">
            <span class="detail-label">Product</span>
            <span class="detail-value">${getProductName(order.product_id)}</span>
          </div>
          <div class="order-detail-item">
            <span class="detail-label">Amount</span>
            <span class="detail-value">${formatCurrency(order.amount, order.currency)}</span>
          </div>
          <div class="order-detail-item">
            <span class="detail-label">Payment Method</span>
            <span class="detail-value">${order.payment_method || '-'}</span>
          </div>
          <div class="order-detail-item">
            <span class="detail-label">Game UID</span>
            <span class="detail-value">${order.game_uid || '-'}</span>
          </div>
        </div>
        <div class="order-footer">
          <span class="order-date">${formattedDate}</span>
          <button class="btn-view-details" onclick="viewOrderDetails('${order.order_id}')">
            View Details
          </button>
        </div>
      </div>
    `;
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
    refreshBtn.classList.add('loading');
  }

  function showEmpty() {
    hideAllStates();
    emptyState.classList.remove('hidden');
    refreshBtn.classList.remove('loading');
  }

  function showError(message) {
    hideAllStates();
    errorMessage.textContent = message;
    errorState.classList.remove('hidden');
    refreshBtn.classList.remove('loading');
  }

  function hideAllStates() {
    loadingState.classList.add('hidden');
    emptyState.classList.add('hidden');
    errorState.classList.add('hidden');
    ordersList.classList.add('hidden');
  }

  function updatePagination(page, pagination) {
    currentPage = page;
    const totalPages = Math.ceil(pagination.total / itemsPerPage) || 1;

    pageInfo.textContent = `${page} / ${totalPages}`;
    prevPageBtn.disabled = page <= 1;
    nextPageBtn.disabled = page >= totalPages;

    if (totalPages > 1) {
      paginationControls.classList.remove('hidden');
    } else {
      paginationControls.classList.add('hidden');
    }
  }

  // Event Handlers
  function handleRefresh() {
    fetchOrders(currentPage, currentFilter);
  }

  function handleRetry() {
    fetchOrders(currentPage, currentFilter);
  }

  function handleFilterChange(e) {
    currentFilter = e.target.value;
    currentPage = 1;
    fetchOrders(currentPage, currentFilter);
  }

  function handlePrevPage() {
    if (currentPage > 1) {
      fetchOrders(currentPage - 1, currentFilter);
    }
  }

  function handleNextPage() {
    const totalPages = Math.ceil(totalOrders / itemsPerPage);
    if (currentPage < totalPages) {
      fetchOrders(currentPage + 1, currentFilter);
    }
  }

  // Global function for view details button
  window.viewOrderDetails = function (orderId) {
    // Navigate to order detail page or show modal
    // For now, just log - can be enhanced later
    console.log('View order details:', orderId);
    // TODO: Implement order detail view
    alert(`Order ID: ${orderId}\nDetail view coming soon.`);
  };

  // Initialize
  function init() {
    // Check authentication
    const token = window.authSession?.getAccessToken();
    if (!token) {
      window.location.href = '/login?redirect=/orders';
      return;
    }

    // Add event listeners
    refreshBtn.addEventListener('click', handleRefresh);
    retryBtn.addEventListener('click', handleRetry);
    statusFilter.addEventListener('change', handleFilterChange);
    prevPageBtn.addEventListener('click', handlePrevPage);
    nextPageBtn.addEventListener('click', handleNextPage);

    // Initial load
    fetchOrders(currentPage, currentFilter);
  }

  // Start when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
