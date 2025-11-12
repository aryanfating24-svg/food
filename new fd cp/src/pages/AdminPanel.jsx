import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './AdminPanel.css';

function AdminPanel() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [completing, setCompleting] = useState(null);

  const fetchStatus = async () => {
    try {
      const data = await api.getQueueStatus();
      setStatus(data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to fetch status:', error);
    }
  };

  useEffect(() => {
    fetchStatus();
    const interval = setInterval(fetchStatus, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleCompleteOrder = async (orderId) => {
    if (!confirm('Mark this order as completed?')) {
      return;
    }

    setCompleting(orderId);
    try {
      const result = await api.completeOrder(orderId);
      if (result.success) {
        alert('Order completed successfully!');
        fetchStatus();
      } else {
        alert(result.message || 'Failed to complete order');
      }
    } catch (error) {
      alert('Error completing order: ' + error.message);
    } finally {
      setCompleting(null);
    }
  };

  if (loading) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  const kitchenOrders = status?.kitchen?.activeOrders || [];

  return (
    <div className="container">
      <div className="admin-panel">
        <h2>👨‍🍳 Kitchen Management</h2>
        <p className="admin-description">
          Complete orders that are ready to be served
        </p>

        <div className="kitchen-info-card">
          <h3>📦 Kitchen Buffer (Preparation Area)</h3>
          <p className="info-text">
            The kitchen can only prepare <strong>3 orders at a time</strong>. This is implemented using a 
            <code>CircularQueue</code> data structure with fixed capacity. When the kitchen is full, 
            new orders wait in the queue. As orders are completed, the next orders automatically 
            move from the queue to the kitchen.
          </p>
          <div className="capacity-indicator">
            <span>Capacity: {status.kitchen.size} / {status.kitchen.capacity}</span>
            <span className={status.kitchen.isFull ? 'status-full' : 'status-available'}>
              {status.kitchen.isFull ? '🔴 Full' : '🟢 Available'}
            </span>
          </div>
        </div>

        {kitchenOrders.length === 0 ? (
          <div className="empty-kitchen">
            <p>No orders in kitchen</p>
            <p className="hint">Orders will automatically move here from the queue when placed</p>
          </div>
        ) : (
          <div className="kitchen-orders-grid">
            {kitchenOrders.map((order) => (
              <div key={order.id} className="kitchen-order-card">
                <div className="order-header">
                  <span className="order-id">Order #{order.id}</span>
                  {order.isVip && <span className="badge vip">⭐ VIP</span>}
                </div>
                
                <div className="order-customer">
                  <strong>{order.customerName}</strong>
                </div>

                <div className="order-items-list">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="order-item-row">
                      <span>{item.name}</span>
                      <span className="item-qty">×{item.quantity}</span>
                    </div>
                  ))}
                </div>

                <div className="order-pricing-admin">
                  {order.isVip && order.vipSurcharge > 0 ? (
                    <>
                      <div className="pricing-detail">
                        <span>Subtotal:</span>
                        <span>${order.subtotal.toFixed(2)}</span>
                      </div>
                      <div className="pricing-detail vip-fee">
                        <span>⭐ VIP Fee ({order.vipSurchargePercent}%):</span>
                        <span>+${order.vipSurcharge.toFixed(2)}</span>
                      </div>
                      <div className="pricing-total">
                        <span>Total:</span>
                        <span>${order.totalAmount.toFixed(2)}</span>
                      </div>
                    </>
                  ) : (
                    <div className="pricing-total">
                      <span>Total:</span>
                      <span>${order.totalAmount.toFixed(2)}</span>
                    </div>
                  )}
                </div>

                <div className="order-time">
                  Started: {new Date(order.startedAt).toLocaleTimeString()}
                </div>

                <button 
                  className="complete-btn"
                  onClick={() => handleCompleteOrder(order.id)}
                  disabled={completing === order.id}
                >
                  {completing === order.id ? 'Completing...' : '✓ Mark as Complete'}
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="admin-info">
          <h3>📚 Data Structures Used</h3>
          <div className="info-grid">
            <div className="info-card">
              <h4>Order Queues</h4>
              <code>LinkedList (FIFO)</code>
              <p>Separate queues for Normal and VIP orders. VIP orders get priority when moving to kitchen.</p>
            </div>
            <div className="info-card">
              <h4>Kitchen Buffer</h4>
              <code>CircularQueue</code>
              <p>Fixed-size ring buffer (capacity: 3) that prevents kitchen overload and manages preparation slots efficiently.</p>
            </div>
            <div className="info-card">
              <h4>Order History</h4>
              <code>DoublyLinkedList</code>
              <p>Completed orders stored with bidirectional links for efficient navigation and pagination.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
