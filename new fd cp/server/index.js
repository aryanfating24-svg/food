/**
 * Express Server Entry Point
 * 
 * C++ Migration Notes:
 * - Use Crow: CROW_ROUTE(app, "/api/orders").methods("POST"_method)
 * - Or Drogon: app().registerHandler("/api/orders", &OrderController::create)
 * - CORS handling via framework middleware
 */

import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import orderRoutes from './routes/orders.js';
import queueRoutes from './routes/queue.js';
import authRoutes from './routes/auth.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from React build (production)
app.use(express.static(path.join(__dirname, '../dist')));

// Request logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/queue', queueRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    timestamp: new Date().toISOString(),
    service: 'Food Ordering DSA Backend'
  });
});

// Serve React app for all non-API routes (production)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../dist/index.html'));
});

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
  console.log(`📊 API endpoints:`);
  console.log(`   - POST   /api/auth/signup`);
  console.log(`   - POST   /api/auth/login`);
  console.log(`   - POST   /api/orders`);
  console.log(`   - GET    /api/orders/:id`);
  console.log(`   - DELETE /api/orders/:id`);
  console.log(`   - GET    /api/orders/history/list`);
  console.log(`   - GET    /api/queue/status`);
  console.log(`   - POST   /api/queue/tick`);
  console.log(`   - POST   /api/queue/demo`);
  console.log(`   - POST   /api/queue/reset`);
});
