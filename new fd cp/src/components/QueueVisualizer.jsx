import React from 'react';
import './QueueVisualizer.css';

function QueueVisualizer({ queue, isVip }) {
  if (queue.isEmpty) {
    return (
      <div className="queue-empty">
        <p>Queue is empty</p>
        <p className="queue-info">Size: 0</p>
      </div>
    );
  }

  return (
    <div className="queue-visualizer">
      <div className="queue-info">
        <span>Size: {queue.size}</span>
        <span>Front → Rear</span>
      </div>
      
      <div className="queue-items">
        {queue.orders.map((order, index) => (
          <div 
            key={order.id} 
            className={`queue-node ${isVip ? 'vip' : 'normal'}`}
          >
            <div className="node-header">
              <span className="node-label">
                {index === 0 ? 'HEAD' : index === queue.orders.length - 1 ? 'TAIL' : ''}
              </span>
              {isVip && <span className="vip-star">⭐</span>}
            </div>
            <div className="node-content">
              <div className="order-id">#{order.id}</div>
              <div className="customer-name">{order.customerName}</div>
              <div className="order-items-count">{order.items.length} items</div>
              <div className="order-amount">${order.totalAmount.toFixed(2)}</div>
            </div>
            {index < queue.orders.length - 1 && (
              <div className="node-arrow">→</div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default QueueVisualizer;
