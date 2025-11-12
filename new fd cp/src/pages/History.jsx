import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './History.css';

function History() {
  const [history, setHistory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const fetchHistory = async (pageNum) => {
    try {
      setLoading(true);
      const data = await api.getHistory(pageNum, pageSize);
      setHistory(data);
      setPage(pageNum);
    } catch (error) {
      console.error('Failed to fetch history:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory(1);
  }, []);

  if (loading) {
    return <div className="container"><div className="loading">Loading history...</div></div>;
  }

  if (!history || history.items.length === 0) {
    return (
      <div className="container">
        <div className="history-empty">
          <h2>📜 Order History</h2>
          <p>No completed orders yet</p>
          <p className="dsa-note">
            Data Structure: <code>DoublyLinkedList</code> - Supports bidirectional navigation
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="history-container">
        <div className="history-header">
          <div>
            <h2>📜 Order History</h2>
            <p className="dsa-note">
              Data Structure: <code>DoublyLinkedList</code> - O(1) insertion, bidirectional traversal
            </p>
          </div>
          <div className="history-stats">
            <span>Total: {history.totalItems} orders</span>
            <span>Page {history.page} of {history.totalPages}</span>
          </div>
        </div>

        <div className="history-list">
          {history.items.map((order, index) => (
            <div key={order.id} className="history-order">
              <div className="order-header">
                <div className="order-main-info">
                  <span className="order-id">#{order.id}</span>
                  <span className="customer-name">{order.customerName}</span>
                  {order.isVip && <span className="badge vip">VIP</span>}
                </div>
                <div className="order-amount">${order.totalAmount.toFixed(2)}</div>
              </div>

              <div className="order-items">
                {order.items.map((item, idx) => (
                  <div key={idx} className="order-item">
                    <span>{item.name}</span>
                    <span className="item-quantity">×{item.quantity}</span>
                    <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {order.isVip && order.vipSurcharge > 0 && (
                <div className="order-pricing">
                  <div className="pricing-row">
                    <span>Subtotal:</span>
                    <span>${order.subtotal.toFixed(2)}</span>
                  </div>
                  <div className="pricing-row vip-surcharge-row">
                    <span>⭐ VIP Priority Service ({order.vipSurchargePercent}%):</span>
                    <span>+${order.vipSurcharge.toFixed(2)}</span>
                  </div>
                </div>
              )}

              <div className="order-timeline">
                <div className="timeline-item">
                  <span className="timeline-label">Created:</span>
                  <span className="timeline-value">{new Date(order.createdAt).toLocaleString()}</span>
                </div>
                <div className="timeline-item">
                  <span className="timeline-label">Started:</span>
                  <span className="timeline-value">{new Date(order.startedAt).toLocaleString()}</span>
                </div>
                <div className="timeline-item">
                  <span className="timeline-label">Completed:</span>
                  <span className="timeline-value">{new Date(order.completedAt).toLocaleString()}</span>
                </div>
              </div>

              <div className="order-navigation">
                <span className="nav-label">
                  {index === 0 ? '← HEAD' : index === history.items.length - 1 ? 'TAIL →' : '↔ NODE'}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="pagination">
          <button 
            className="secondary"
            disabled={!history.hasPrev}
            onClick={() => fetchHistory(page - 1)}
          >
            ← Previous
          </button>
          <span className="page-info">
            Page {history.page} of {history.totalPages}
          </span>
          <button 
            className="secondary"
            disabled={!history.hasNext}
            onClick={() => fetchHistory(page + 1)}
          >
            Next →
          </button>
        </div>
      </div>
    </div>
  );
}

export default History;
