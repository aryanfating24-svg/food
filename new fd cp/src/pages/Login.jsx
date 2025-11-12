import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [userType, setUserType] = useState('customer'); // 'customer' or 'admin'
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isSignUp ? '/api/auth/signup' : '/api/auth/login';
      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, userType })
      });

      const data = await response.json();

      if (!response.ok) {
        // If Supabase not configured, fallback to localStorage
        if (response.status === 503) {
          handleLocalStorageAuth();
          return;
        }
        setError(data.error || 'Authentication failed');
        setLoading(false);
        return;
      }

      // Store user data
      const userData = {
        id: data.id,
        email: data.email,
        userType: data.userType,
        createdAt: data.createdAt
      };
      
      localStorage.setItem('currentUser', JSON.stringify(userData));
      
      if (isSignUp) {
        alert('Account created successfully!');
      }
      
      navigate(userType === 'admin' ? '/admin' : '/');
    } catch (err) {
      // Network error - fallback to localStorage
      console.error('API Error:', err);
      handleLocalStorageAuth();
    } finally {
      setLoading(false);
    }
  };

  // Fallback localStorage authentication
  const handleLocalStorageAuth = () => {
    try {
      if (isSignUp) {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        
        if (users.find(u => u.email === email)) {
          setError('User already exists');
          return;
        }
        
        const userData = { email, password, userType };
        users.push(userData);
        localStorage.setItem('users', JSON.stringify(users));
        localStorage.setItem('currentUser', JSON.stringify(userData));
        
        alert('Account created successfully! (Using localStorage)');
        navigate(userType === 'admin' ? '/admin' : '/');
      } else {
        const users = JSON.parse(localStorage.getItem('users') || '[]');
        const user = users.find(u => u.email === email && u.password === password && u.userType === userType);
        
        if (!user) {
          setError('Invalid email, password, or user type');
          return;
        }
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        navigate(userType === 'admin' ? '/admin' : '/');
      }
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{isSignUp ? 'Create Account' : 'Login'}</h2>
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>User Type</label>
            <div className="user-type-selector">
              <button
                type="button"
                className={userType === 'customer' ? 'active' : ''}
                onClick={() => setUserType('customer')}
              >
                👤 Customer
              </button>
              <button
                type="button"
                className={userType === 'admin' ? 'active' : ''}
                onClick={() => setUserType('admin')}
              >
                🔐 Admin
              </button>
            </div>
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              minLength={6}
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="primary" disabled={loading}>
            {loading ? 'Please wait...' : (isSignUp ? 'Sign Up' : 'Login')}
          </button>
        </form>

        <div className="toggle-mode">
          {isSignUp ? (
            <p>
              Already have an account?{' '}
              <button onClick={() => setIsSignUp(false)}>Login</button>
            </p>
          ) : (
            <p>
              Don't have an account?{' '}
              <button onClick={() => setIsSignUp(true)}>Sign Up</button>
            </p>
          )}
        </div>

        <div className="demo-credentials">
          <p><strong>Demo Credentials:</strong></p>
          <p>Admin: admin@food.com / admin123</p>
          <p>Customer: customer@food.com / customer123</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
