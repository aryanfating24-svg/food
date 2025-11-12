import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import QueueVisualizer from '../components/QueueVisualizer';
import KitchenVisualizer from '../components/KitchenVisualizer';
import StatsCard from '../components/StatsCard';
import './Dashboard.css';

function Dashboard() {
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [autoRefresh, setAutoRefresh] = useState(true);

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
    
    if (autoRefresh) {
      const interval = setInterval(fetchStatus, 2000);
      return () => clearInterval(interval);
    }
  }, [autoRefresh]);

  if (loading) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="container">
      <div className="dashboard-header">
        <h2>System Dashboard</h2>
        <div className="header-controls">
          <label className="toggle">
            <input 
              type="checkbox" 
              checked={autoRefresh}
              onChange={(e) => setAutoRefresh(e.target.checked)}
            />
            Auto-refresh
          </label>
          <button className="primary" onClick={fetchStatus}>
            🔄 Refresh
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <StatsCard 
          title="Total Orders" 
          value={status.stats.totalOrders}
          icon="📦"
        />
        <StatsCard 
          title="Pending" 
          value={status.stats.pending}
          icon="⏳"
          color="warning"
        />
        <StatsCard 
          title="Preparing" 
          value={status.stats.preparing}
          icon="👨‍🍳"
          color="primary"
        />
        <StatsCard 
          title="Completed" 
          value={status.stats.completed}
          icon="✅"
          color="success"
        />
      </div>

      <div className="visualizers-grid">
        <div className="queue-section">
          <h3>🌟 VIP Queue (Priority)</h3>
          <div className="dsa-label">Data Structure: <code>LinkedList (FIFO)</code></div>
          <QueueVisualizer 
            queue={status.vipQueue}
            isVip={true}
          />
        </div>

        <div className="queue-section">
          <h3>👥 Normal Queue</h3>
          <div className="dsa-label">Data Structure: <code>LinkedList (FIFO)</code></div>
          <QueueVisualizer 
            queue={status.normalQueue}
            isVip={false}
          />
        </div>

        <div className="kitchen-section">
          <h3>👨‍🍳 Kitchen Buffer (Preparation Area)</h3>
          <div className="dsa-label">
            Data Structure: <code>CircularQueue (Capacity: {status.kitchen.capacity})</code>
          </div>
          <div className="kitchen-explanation">
            The kitchen can only prepare <strong>{status.kitchen.capacity} orders simultaneously</strong>. 
            This circular queue prevents overload and ensures efficient order processing. 
            When full, new orders wait in the queue.
          </div>
          <KitchenVisualizer kitchen={status.kitchen} />
        </div>
      </div>

      <div className="recent-history">
        <h3>📜 Recent Completions</h3>
        <div className="dsa-label">Data Structure: <code>DoublyLinkedList</code></div>
        {status.history.recentOrders.length === 0 ? (
          <p className="empty-state">No completed orders yet</p>
        ) : (
          <div className="history-list">
            {status.history.recentOrders.slice(0, 5).map((order) => (
              <div key={order.id} className="history-item">
                <span className="order-id">#{order.id}</span>
                <span className="customer-name">{order.customerName}</span>
                {order.isVip && <span className="badge vip">VIP</span>}
                <span className="order-total">
                  ${order.totalAmount.toFixed(2)}
                  {order.isVip && order.vipSurcharge > 0 && (
                    <span className="vip-fee-indicator" title={`Includes $${order.vipSurcharge.toFixed(2)} VIP fee`}>
                      ⭐
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
