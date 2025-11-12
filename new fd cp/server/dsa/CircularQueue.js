/**
 * Circular Queue (Ring Buffer) - Kitchen Buffer Implementation
 * Used for: Kitchen active order slots
 * 
 * Time Complexity:
 * - enqueue: O(1)
 * - dequeue: O(1)
 * - isFull: O(1)
 * 
 * Space Complexity: O(capacity)
 * 
 * C++ Migration Notes:
 * - Use std::vector<T> or fixed-size array
 * - Template class: template<typename T>
 * - Consider std::optional<T> for empty slots
 */

export class CircularQueue {
  constructor(capacity = 3, name = 'Kitchen') {
    this.capacity = capacity;
    this.buffer = new Array(capacity).fill(null);
    this.front = 0;
    this.rear = -1;
    this.size = 0;
    this.name = name;
  }

  /**
   * Add element to circular queue
   * @param {*} data - Order data
   * @returns {boolean} - Success status
   */
  enqueue(data) {
    if (this.isFull()) {
      return false;
    }
    
    this.rear = (this.rear + 1) % this.capacity;
    this.buffer[this.rear] = data;
    this.size++;
    
    return true;
  }

  /**
   * Remove and return element from front
   * @returns {*} - Order data or null if empty
   */
  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    
    const data = this.buffer[this.front];
    this.buffer[this.front] = null;
    this.front = (this.front + 1) % this.capacity;
    this.size--;
    
    // Reset pointers when empty for cleaner visualization
    if (this.isEmpty()) {
      this.front = 0;
      this.rear = -1;
    }
    
    return data;
  }

  /**
   * View front element without removing
   * @returns {*} - Order data or null if empty
   */
  peek() {
    return this.isEmpty() ? null : this.buffer[this.front];
  }

  /**
   * Check if queue is full
   * @returns {boolean}
   */
  isFull() {
    return this.size === this.capacity;
  }

  /**
   * Check if queue is empty
   * @returns {boolean}
   */
  isEmpty() {
    return this.size === 0;
  }

  /**
   * Get current size
   * @returns {number}
   */
  getSize() {
    return this.size;
  }

  /**
   * Get available slots
   * @returns {number}
   */
  getAvailableSlots() {
    return this.capacity - this.size;
  }

  /**
   * Convert to array for visualization (shows all slots including empty)
   * @returns {Array}
   */
  toArray() {
    return this.buffer.map((item, index) => ({
      slot: index,
      order: item,
      isActive: item !== null,
      isFront: index === this.front && !this.isEmpty(),
      isRear: index === this.rear && !this.isEmpty()
    }));
  }

  /**
   * Get active orders only
   * @returns {Array}
   */
  getActiveOrders() {
    return this.buffer.filter(item => item !== null);
  }

  /**
   * Clear all elements
   * @returns {void}
   */
  clear() {
    this.buffer = new Array(this.capacity).fill(null);
    this.front = 0;
    this.rear = -1;
    this.size = 0;
  }

  /**
   * Get queue metadata for monitoring
   * @returns {Object}
   */
  getMetadata() {
    return {
      name: this.name,
      capacity: this.capacity,
      size: this.size,
      availableSlots: this.getAvailableSlots(),
      isFull: this.isFull(),
      isEmpty: this.isEmpty(),
      utilizationPercent: Math.round((this.size / this.capacity) * 100)
    };
  }
}
