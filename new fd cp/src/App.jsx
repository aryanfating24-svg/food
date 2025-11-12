import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import OrderForm from './pages/OrderForm';
import AdminPanel from './pages/AdminPanel';
import History from './pages/History';
import Login from './pages/Login';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import './App.css';

function App() {
  // Initialize demo accounts
  useEffect(() => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.length === 0) {
      // Create demo accounts
      const demoUsers = [
        { email: 'admin@food.com', password: 'admin123', userType: 'admin' },
        { email: 'customer@food.com', password: 'customer123', userType: 'customer' }
      ];
      localStorage.setItem('users', JSON.stringify(demoUsers));
    }
  }, []);

  return (
    <Router>
      <div className="app">
        <Navbar />
        
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login />} />
            
            <Route path="/" element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            } />
            
            <Route path="/order" element={
              <ProtectedRoute>
                <OrderForm />
              </ProtectedRoute>
            } />
            
            <Route path="/history" element={
              <ProtectedRoute>
                <History />
              </ProtectedRoute>
            } />
            
            <Route path="/admin" element={
              <ProtectedRoute requireAdmin={true}>
                <AdminPanel />
              </ProtectedRoute>
            } />
            
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        
        <footer className="footer">
          <p>Data Structures & Algorithms Demonstration</p>
          <p className="footer-tech">
            <code>LinkedList</code> • <code>CircularQueue</code> • <code>DoublyLinkedList</code>
          </p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
