import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const navigate = useNavigate();
  const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    navigate('/login');
  };

  if (!currentUser) return null;

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🍔 Food Ordering System
        </Link>
        
        <div className="navbar-menu">
          <span className="user-info">
            {currentUser.userType === 'admin' ? '🔐' : '👤'} {currentUser.email}
          </span>
          
          {currentUser.userType === 'customer' && (
            <>
              <Link to="/" className="nav-link">Queue Status</Link>
              <Link to="/order" className="nav-link">New Order</Link>
              <Link to="/history" className="nav-link">History</Link>
            </>
          )}
          
          {currentUser.userType === 'admin' && (
            <Link to="/admin" className="nav-link">Admin Panel</Link>
          )}
          
          <button onClick={handleLogout} className="logout-btn">
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
