import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import './OrderForm.css';

const MENU_ITEMS = [
  { id: 1, name: 'Classic Burger', price: 299, category: 'Main' },
  { id: 2, name: 'Cheese Pizza', price: 399, category: 'Main' },
  { id: 3, name: 'Pasta Carbonara', price: 349, category: 'Main' },
  { id: 4, name: 'Caesar Salad', price: 249, category: 'Salad' },
  { id: 5, name: 'French Fries', price: 99, category: 'Side' },
  { id: 6, name: 'Onion Rings', price: 149, category: 'Side' },
  { id: 7, name: 'Soda', price: 49, category: 'Drink' },
  { id: 8, name: 'Milkshake', price: 149, category: 'Drink' }
];

function OrderForm() {
  const navigate = useNavigate();
  const [customerName, setCustomerName] = useState('');
  const [isVip, setIsVip] = useState(false);
  const [cart, setCart] = useState([]);
  const [submitting, setSubmitting] = useState(false);

  const addToCart = (item) => {
    const existing = cart.find(i => i.id === item.id);
    if (existing) {
      setCart(cart.map(i => 
        i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setCart([...cart, { ...item, quantity: 1 }]);
    }
  };

  const removeFromCart = (itemId) => {
    const existing = cart.find(i => i.id === itemId);
    if (existing.quantity > 1) {
      setCart(cart.map(i => 
        i.id === itemId ? { ...i, quantity: i.quantity - 1 } : i
      ));
    } else {
      setCart(cart.filter(i => i.id !== itemId));
    }
  };

  const deleteFromCart = (itemId) => {
    setCart(cart.filter(i => i.id !== itemId));
  };

  const calculateTotal = () => {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const vipSurcharge = isVip ? (subtotal * 0.15) : 0; // 15% VIP surcharge
    const total = subtotal + vipSurcharge;
    
    return {
      subtotal: subtotal,
      vipSurcharge: vipSurcharge,
      total: total
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!customerName.trim()) {
      alert('Please enter your name');
      return;
    }
    
    if (cart.length === 0) {
      alert('Please add items to your cart');
      return;
    }

    setSubmitting(true);
    
    try {
      const order = await api.createOrder({
        customerName: customerName.trim(),
        isVip,
        items: cart
      });
      
      alert(`Order #${order.id} created successfully!`);
      navigate('/');
    } catch (error) {
      alert('Failed to create order: ' + error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container">
      <div className="order-form-container">
        <h2>Create New Order</h2>
        
        <form onSubmit={handleSubmit} className="order-form">
          <div className="form-section">
            <h3>Customer Information</h3>
            <div className="form-group">
              <label>Name</label>
              <input 
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your name"
                required
              />
            </div>
            
            <div className="form-group checkbox-group">
              <label>
                <input 
                  type="checkbox"
                  checked={isVip}
                  onChange={(e) => setIsVip(e.target.checked)}
                />
                <span className="vip-label">⭐ VIP Customer (Priority Queue + 15% Service Fee)</span>
              </label>
              <p className="vip-benefits">
                VIP Benefits: Skip the line! Your order gets priority processing in the kitchen.
              </p>
            </div>
          </div>

          <div className="form-section">
            <h3>Menu</h3>
            <div className="menu-grid">
              {MENU_ITEMS.map(item => (
                <div key={item.id} className="menu-item">
                  <div className="menu-item-info">
                    <div className="menu-item-name">{item.name}</div>
                    <div className="menu-item-category">{item.category}</div>
                    <div className="menu-item-price">₹{item.price}</div>
                  </div>
                  <button 
                    type="button"
                    className="primary"
                    onClick={() => addToCart(item)}
                  >
                    Add +
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="form-section cart-section">
            <h3>Cart ({cart.length} items)</h3>
            {cart.length === 0 ? (
              <p className="empty-cart">Your cart is empty</p>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map(item => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-info">
                        <div className="cart-item-name">{item.name}</div>
                        <div className="cart-item-price">
                          ₹{item.price} × {item.quantity} = ₹{(item.price * item.quantity)}
                        </div>
                      </div>
                      <div className="cart-item-controls">
                        <button 
                          type="button"
                          className="secondary"
                          onClick={() => removeFromCart(item.id)}
                        >
                          -
                        </button>
                        <span className="quantity">{item.quantity}</span>
                        <button 
                          type="button"
                          className="secondary"
                          onClick={() => addToCart(item)}
                        >
                          +
                        </button>
                        <button 
                          type="button"
                          className="danger"
                          onClick={() => deleteFromCart(item.id)}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="cart-summary">
                  <div className="cart-subtotal">
                    <span>Subtotal:</span>
                    <span>₹{calculateTotal().subtotal.toFixed(2)}</span>
                  </div>
                  {isVip && (
                    <div className="cart-vip-surcharge">
                      <span>⭐ VIP Priority Service (15%):</span>
                      <span className="surcharge-amount">+₹{calculateTotal().vipSurcharge.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="cart-total">
                    <span>Total:</span>
                    <span className="total-amount">₹{calculateTotal().total.toFixed(2)}</span>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="secondary"
              onClick={() => navigate('/')}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className={isVip ? 'vip' : 'primary'}
              disabled={submitting}
            >
              {submitting ? 'Placing Order...' : isVip ? '⭐ Place VIP Order' : 'Place Order'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default OrderForm;
