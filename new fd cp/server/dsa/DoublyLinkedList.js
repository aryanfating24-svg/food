/**
 * Doubly Linked List - Order History Implementation
 * Used for: Completed orders with bidirectional navigation
 * 
 * Time Complexity:
 * - insertAtHead: O(1)
 * - insertAtTail: O(1)
 * - deleteNode: O(1) with node reference
 * - traverse: O(n)
 * 
 * C++ Migration Notes:
 * - Template class: template<typename T>
 * - Use std::shared_ptr for nodes (circular references)
 * - Implement iterator for range-based for loops
 */

class DoublyNode {
  constructor(data) {
    this.data = data;
    this.prev = null;
    this.next = null;
  }
}

export class DoublyLinkedList {
  constructor(name = 'History') {
    this.head = null;
    this.tail = null;
    this.size = 0;
    this.name = name;
  }

  /**
   * Insert at the beginning (most recent order)
   * @param {*} data - Order data
   * @returns {void}
   */
  insertAtHead(data) {
    const newNode = new DoublyNode(data);
    
    if (!this.head) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.next = this.head;
      this.head.prev = newNode;
      this.head = newNode;
    }
    
    this.size++;
  }

  /**
   * Insert at the end (oldest order)
   * @param {*} data - Order data
   * @returns {void}
   */
  insertAtTail(data) {
    const newNode = new DoublyNode(data);
    
    if (!this.tail) {
      this.head = newNode;
      this.tail = newNode;
    } else {
      newNode.prev = this.tail;
      this.tail.next = newNode;
      this.tail = newNode;
    }
    
    this.size++;
  }

  /**
   * Get node at specific index
   * @param {number} index
   * @returns {DoublyNode|null}
   */
  getNodeAt(index) {
    if (index < 0 || index >= this.size) return null;
    
    let current;
    
    // Optimize: traverse from nearest end
    if (index < this.size / 2) {
      current = this.head;
      for (let i = 0; i < index; i++) {
        current = current.next;
      }
    } else {
      current = this.tail;
      for (let i = this.size - 1; i > index; i--) {
        current = current.prev;
      }
    }
    
    return current;
  }

  /**
   * Delete node by reference
   * @param {DoublyNode} node
   * @returns {boolean}
   */
  deleteNode(node) {
    if (!node) return false;
    
    if (node.prev) {
      node.prev.next = node.next;
    } else {
      this.head = node.next;
    }
    
    if (node.next) {
      node.next.prev = node.prev;
    } else {
      this.tail = node.prev;
    }
    
    this.size--;
    return true;
  }

  /**
   * Delete by index
   * @param {number} index
   * @returns {boolean}
   */
  deleteAt(index) {
    const node = this.getNodeAt(index);
    return this.deleteNode(node);
  }

  /**
   * Get data at index
   * @param {number} index
   * @returns {*}
   */
  get(index) {
    const node = this.getNodeAt(index);
    return node ? node.data : null;
  }

  /**
   * Check if list is empty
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
   * Convert to array (forward direction)
   * @returns {Array}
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
   * Convert to array (reverse direction)
   * @returns {Array}
   */
  toArrayReverse() {
    const result = [];
    let current = this.tail;
    
    while (current) {
      result.push(current.data);
      current = current.prev;
    }
    
    return result;
  }

  /**
   * Get paginated results
   * @param {number} page - Page number (1-indexed)
   * @param {number} pageSize - Items per page
   * @returns {Object}
   */
  paginate(page = 1, pageSize = 10) {
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    const totalPages = Math.ceil(this.size / pageSize);
    
    const items = [];
    let current = this.getNodeAt(startIndex);
    let count = 0;
    
    while (current && count < pageSize) {
      items.push(current.data);
      current = current.next;
      count++;
    }
    
    return {
      items,
      page,
      pageSize,
      totalItems: this.size,
      totalPages,
      hasNext: page < totalPages,
      hasPrev: page > 1
    };
  }

  /**
   * Clear all elements
   * @returns {void}
   */
  clear() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }

  /**
   * Get metadata for monitoring
   * @returns {Object}
   */
  getMetadata() {
    return {
      name: this.name,
      size: this.size,
      isEmpty: this.isEmpty(),
      newest: this.head ? this.head.data : null,
      oldest: this.tail ? this.tail.data : null
    };
  }
}
