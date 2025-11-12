/**
 * Queue Management Routes - Admin API
 * 
 * C++ Migration Notes:
 * - Admin authentication middleware
 * - WebSocket support for real-time updates
 */

import express from 'express';
import { orderService } from '../services/OrderService.js';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const router = express.Router();

/**
 * GET /api/queue/status - Get current system status
 */
router.get('/status', (req, res) => {
  try {
    const status = orderService.getStatus();
    res.json(status);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/queue/complete/:orderId - Complete an order (admin action)
 */
router.post('/complete/:orderId', async (req, res) => {
  try {
    const orderId = parseInt(req.params.orderId);
    const result = orderService.completeOrder(orderId);
    
    if (!result.success) {
      return res.status(400).json(result);
    }
    
    // Update in Supabase if configured
    if (isSupabaseConfigured()) {
      await supabase
        .from('orders')
        .update({ 
          status: 'completed',
          completed_at: result.order.completedAt
        })
        .eq('order_id', orderId);
    }
    
    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
