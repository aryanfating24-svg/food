import React from 'react';
import './KitchenVisualizer.css';

function KitchenVisualizer({ kitchen }) {
  return (
    <div className="kitchen-visualizer">
      <div className="kitchen-stats">
        <div className="stat">
          <span className="stat-label">Capacity:</span>
          <span className="stat-value">{kitchen.capacity}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Active:</span>
          <span className="stat-value">{kitchen.size}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Available:</span>
          <span className="stat-value">{kitchen.availableSlots}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Utilization:</span>
          <span className="stat-value">{kitchen.utilizationPercent}%</span>
        </div>
      </div>

      <div className="circular-buffer">
        {kitchen.slots.map((slot) => (
          <div 
            key={slot.slot}
            className={`buffer-slot ${slot.isActive ? 'active' : 'empty'} ${slot.isFront ? 'front' : ''} ${slot.isRear ? 'rear' : ''}`}
          >
            <div className="slot-number">Slot {slot.slot}</div>
            {slot.isFront && <div className="slot-label front-label">FRONT</div>}
            {slot.isRear && <div className="slot-label rear-label">REAR</div>}
            
            {slot.order ? (
              <div className="slot-content">
                <div className="order-id">#{slot.order.id}</div>
                <div className="customer-name">{slot.order.customerName}</div>
                {slot.order.isVip && <span className="badge vip">VIP</span>}
                <div className="order-items-count">{slot.order.items.length} items</div>
                <div className="order-status">🍳 Preparing...</div>
              </div>
            ) : (
              <div className="slot-empty-state">Empty</div>
            )}
          </div>
        ))}
      </div>

      <div className="kitchen-legend">
        <div className="legend-item">
          <div className="legend-box active"></div>
          <span>Active Order</span>
        </div>
        <div className="legend-item">
          <div className="legend-box empty"></div>
          <span>Empty Slot</span>
        </div>
      </div>
    </div>
  );
}

export default KitchenVisualizer;
