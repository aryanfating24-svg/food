/**
 * API Client Service
 * Centralized API calls for easy C++ backend migration
 */

const API_BASE = '/api';

export const api = {
  // Orders
  createOrder: async (orderData) => {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData)
    });
    return res.json();
  },

  getOrder: async (orderId) => {
    const res = await fetch(`${API_BASE}/orders/${orderId}`);
    return res.json();
  },

  cancelOrder: async (orderId) => {
    const res = await fetch(`${API_BASE}/orders/${orderId}`, {
      method: 'DELETE'
    });
    return res.json();
  },

  getHistory: async (page = 1, pageSize = 10) => {
    const res = await fetch(`${API_BASE}/orders/history/list?page=${page}&pageSize=${pageSize}`);
    return res.json();
  },

  // Queue Management
  getQueueStatus: async () => {
    const res = await fetch(`${API_BASE}/queue/status`);
    return res.json();
  },

  completeOrder: async (orderId) => {
    const res = await fetch(`${API_BASE}/queue/complete/${orderId}`, {
      method: 'POST'
    });
    return res.json();
  }
};
