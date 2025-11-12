/**
 * Singly Linked List - FIFO Queue Implementation
 * Used for: Normal Orders Queue, VIP Orders Queue
 * 
 * Time Complexity:
 * - enqueue: O(1)
 * - dequeue: O(1)
 * - peek: O(1)
 * 
 * C++ Migration Notes:
 * - Convert to template class: template<typename T>
 * - Use smart pointers (std::unique_ptr) for memory management
 * - Implement copy constructor and assignment operator
 */

class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

export class LinkedList {
  constructor(name = 'Queue') {
    this.head = null;
    this.tail = null;
    this.size = 0;
    this.name = name;
  }

  /**
   * Add element to the end of queue (enqueue)
   * @param {*} data - Order data
   * @returns {void}
   */
  enqueue(data) {
    const newNode = new Node(data);
    
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      this.tail.next = newNode;
      this.tail = newNode;
    }
    
    this.size++;
  }

  /**
   * Remove and return element from front of queue (dequeue)
   * @returns {*} - Order data or null if empty
   */
  dequeue() {
    if (!this.head) return null;
    
    const data = this.head.data;
    this.head = this.head.next;
    
    if (!this.head) {
      this.tail = null;
    }
    
    this.size--;
    return data;
  }

  /**
   * View front element without removing
   * @returns {*} - Order data or null if empty
   */
  peek() {
    return this.head ? this.head.data : null;
  }

  /**
   * Check if queue is empty
   * @returns {boolean}
   */
  isEmpty() {
    return this.size === 0;
  }

  /**
   * Get current queue size
   * @returns {number}
   */
  getSize() {
    return this.size;
  }

  /**
   * Convert queue to array for visualization
   * @returns {Array} - Array of order data
   */
  toArray() {
    const result = [];
    let current = this.head;
    
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    
    return result;
  }

  /**
   * Clear all elements from queue
   * @returns {void}
   */
  clear() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  /**
   * Get queue metadata for monitoring
   * @returns {Object}
   */
  getMetadata() {
    return {
      name: this.name,
      size: this.size,
      isEmpty: this.isEmpty(),
      front: this.peek()
    };
  }
}
