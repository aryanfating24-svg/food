/**
 * Order Service - Business Logic Layer
 * Manages order lifecycle and DSA operations
 * 
 * C++ Migration Notes:
 * - Convert to class with dependency injection
 * - Use std::chrono for timestamps
 * - Implement as singleton or service container pattern
 */

import { LinkedList } from '../dsa/LinkedList.js';
import { CircularQueue } from '../dsa/CircularQueue.js';
import { DoublyLinkedList } from '../dsa/DoublyLinkedList.js';

class OrderService {
  constructor() {
    // Initialize DSA structures
    this.normalQueue = new LinkedList('Normal Orders');
    this.vipQueue = new LinkedList('VIP Orders');
    this.kitchenBuffer = new CircularQueue(3, 'Kitchen');
    this.orderHistory = new DoublyLinkedList('Completed Orders');
    
    // Order tracking
    this.orders = new Map(); // orderId -> order object
    this.nextOrderId = 1;
    
    // VIP Configuration
    this.VIP_SURCHARGE_PERCENT = 15; // 15% extra for VIP service
  }

  /**
   * Create a new order
   * @param {Object} orderData
   * @returns {Object} - Created order
   */
  createOrder(orderData) {
    const isVip = orderData.isVip || false;
    const pricing = this.calculateTotal(orderData.items, isVip);
    
    const order = {
      id: this.nextOrderId++,
      customerId: orderData.customerId,
      customerName: orderData.customerName,
      items: orderData.items || [],
      isVip: isVip,
      status: 'pending',
      subtotal: pricing.subtotal,
      vipSurcharge: pricing.vipSurcharge,
      vipSurchargePercent: pricing.vipSurchargePercent,
      totalAmount: pricing.total,
      createdAt: new Date().toISOString(),
      queuedAt: new Date().toISOString(),
      startedAt: null,
      completedAt: null
    };

    this.orders.set(order.id, order);

    // Add to appropriate queue (VIP gets priority)
    if (order.isVip) {
      this.vipQueue.enqueue(order);
    } else {
      this.normalQueue.enqueue(order);
    }

    // Automatically try to move to kitchen if space available
    this.moveToKitchen();

    return order;
  }

  /**
   * Calculate order total
   * @param {Array} items
   * @param {boolean} isVip
   * @returns {Object} - { subtotal, vipSurcharge, total }
   */
  calculateTotal(items, isVip = false) {
    const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const vipSurcharge = isVip ? (subtotal * this.VIP_SURCHARGE_PERCENT / 100) : 0;
    const total = subtotal + vipSurcharge;
    
    return {
      subtotal: Math.round(subtotal * 100) / 100,
      vipSurcharge: Math.round(vipSurcharge * 100) / 100,
      vipSurchargePercent: isVip ? this.VIP_SURCHARGE_PERCENT : 0,
      total: Math.round(total * 100) / 100
    };
  }

  /**
   * Cancel a pending order
   * @param {number} orderId
   * @returns {boolean}
   */
  cancelOrder(orderId) {
    const order = this.orders.get(orderId);
    
    if (!order || order.status !== 'pending') {
      return false;
    }

    // Remove from queue (requires linear search)
    const queue = order.isVip ? this.vipQueue : this.normalQueue;
    const queueArray = queue.toArray();
    const filteredOrders = queueArray.filter(o => o.id !== orderId);
    
    // Rebuild queue
    queue.clear();
    filteredOrders.forEach(o => queue.enqueue(o));
    
    order.status = 'cancelled';
    order.cancelledAt = new Date().toISOString();
    
    return true;
  }

  /**
   * Move orders from queue to kitchen (called automatically when order is created)
   * @returns {Object} - Move results
   */
  moveToKitchen() {
    const results = {
      moved: [],
      kitchenFull: false
    };

    // Move orders from queues to kitchen (VIP priority)
    while (!this.kitchenBuffer.isFull()) {
      let order = this.vipQueue.dequeue();
      
      if (!order) {
        order = this.normalQueue.dequeue();
      }
      
      if (!order) break;

      order.status = 'preparing';
      order.startedAt = new Date().toISOString();
      
      this.kitchenBuffer.enqueue(order);
      results.moved.push(order);
    }

    results.kitchenFull = this.kitchenBuffer.isFull();

    return results;
  }

  /**
   * Complete an order (admin action)
   * @param {number} orderId
   * @returns {Object} - Result
   */
  completeOrder(orderId) {
    const order = this.orders.get(orderId);
    
    if (!order || order.status !== 'preparing') {
      return { success: false, message: 'Order not found or not in kitchen' };
    }

    // Find and remove from kitchen buffer
    const kitchenOrders = this.kitchenBuffer.getActiveOrders();
    const orderIndex = kitchenOrders.findIndex(o => o.id === orderId);
    
    if (orderIndex === -1) {
      return { success: false, message: 'Order not in kitchen' };
    }

    // Remove from circular queue by rebuilding it
    const allOrders = this.kitchenBuffer.toArray();
    this.kitchenBuffer.clear();
    
    allOrders.forEach(slot => {
      if (slot.order && slot.order.id !== orderId) {
        this.kitchenBuffer.enqueue(slot.order);
      }
    });

    // Mark as completed
    order.status = 'completed';
    order.completedAt = new Date().toISOString();
    this.orderHistory.insertAtHead(order);

    // Try to move next order from queue to kitchen
    this.moveToKitchen();

    return { success: true, order };
  }

  /**
   * Get current system status
   * @returns {Object}
   */
  getStatus() {
    return {
      normalQueue: {
        ...this.normalQueue.getMetadata(),
        orders: this.normalQueue.toArray()
      },
      vipQueue: {
        ...this.vipQueue.getMetadata(),
        orders: this.vipQueue.toArray()
      },
      kitchen: {
        ...this.kitchenBuffer.getMetadata(),
        slots: this.kitchenBuffer.toArray(),
        activeOrders: this.kitchenBuffer.getActiveOrders()
      },
      history: {
        ...this.orderHistory.getMetadata(),
        recentOrders: this.orderHistory.toArray().slice(0, 10)
      },
      stats: {
        totalOrders: this.orders.size,
        pending: this.normalQueue.getSize() + this.vipQueue.getSize(),
        preparing: this.kitchenBuffer.getSize(),
        completed: this.orderHistory.getSize()
      }
    };
  }

  /**
   * Get order by ID
   * @param {number} orderId
   * @returns {Object|null}
   */
  getOrder(orderId) {
    return this.orders.get(orderId) || null;
  }

  /**
   * Get order history with pagination
   * @param {number} page
   * @param {number} pageSize
   * @returns {Object}
   */
  getHistory(page = 1, pageSize = 10) {
    return this.orderHistory.paginate(page, pageSize);
  }

  /**
   * Get all orders in kitchen
   * @returns {Array}
   */
  getKitchenOrders() {
    return this.kitchenBuffer.getActiveOrders();
  }


}

// Singleton instance
export const orderService = new OrderService();
