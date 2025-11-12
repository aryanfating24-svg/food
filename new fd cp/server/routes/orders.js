/**
 * Order Routes - API Endpoints
 * 
 * C++ Migration Notes:
 * - Use Crow, Drogon, or similar C++ web framework
 * - JSON serialization: nlohmann/json library
 * - Route handlers map directly to C++ lambda functions
 */

import express from 'express';
import { orderService } from '../services/OrderService.js';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const router = express.Router();

/**
 * POST /api/orders - Create new order
 */
router.post('/', async (req, res) => {
  try {
    const order = orderService.createOrder(req.body);
    
    // Persist to Supabase if configured
    if (isSupabaseConfigured()) {
      await supabase.from('orders').insert({
        order_id: order.id,
        customer_name: order.customerName,
        is_vip: order.isVip,
        status: order.status,
        total_amount: order.totalAmount,
        items: order.items,
        created_at: order.createdAt
      });
    }
    
    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/orders/:id - Get order by ID
 */
router.get('/:id', (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    const order = orderService.getOrder(orderId);
    
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    
    res.json(order);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * DELETE /api/orders/:id - Cancel order
 */
router.delete('/:id', async (req, res) => {
  try {
    const orderId = parseInt(req.params.id);
    const success = orderService.cancelOrder(orderId);
    
    if (!success) {
      return res.status(400).json({ error: 'Cannot cancel order' });
    }
    
    // Update in Supabase if configured
    if (isSupabaseConfigured()) {
      await supabase
        .from('orders')
        .update({ status: 'cancelled' })
        .eq('order_id', orderId);
    }
    
    res.json({ success: true, orderId });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/orders/history - Get order history
 */
router.get('/history/list', (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const pageSize = parseInt(req.query.pageSize) || 10;
    
    const history = orderService.getHistory(page, pageSize);
    res.json(history);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
