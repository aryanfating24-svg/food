/**
 * Authentication Routes
 */

import express from 'express';
import { supabase, isSupabaseConfigured } from '../config/supabase.js';

const router = express.Router();

/**
 * POST /api/auth/signup - Create new user account
 */
router.post('/signup', async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    if (!email || !password || !userType) {
      return res.status(400).json({ error: 'Email, password, and userType are required' });
    }

    if (!['customer', 'admin'].includes(userType)) {
      return res.status(400).json({ error: 'Invalid user type' });
    }

    if (isSupabaseConfigured()) {
      // Check if user already exists
      const { data: existingUser } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .single();

      if (existingUser) {
        return res.status(400).json({ error: 'User already exists' });
      }

      // Create new user
      const { data, error } = await supabase
        .from('users')
        .insert({
          email,
          password, // In production, hash this password!
          user_type: userType
        })
        .select()
        .single();

      if (error) throw error;

      res.status(201).json({
        id: data.id,
        email: data.email,
        userType: data.user_type,
        createdAt: data.created_at
      });
    } else {
      // Fallback to localStorage (client-side only)
      res.status(201).json({
        email,
        userType,
        message: 'User created in localStorage (Supabase not configured)'
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * POST /api/auth/login - Login user
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password, userType } = req.body;

    if (!email || !password || !userType) {
      return res.status(400).json({ error: 'Email, password, and userType are required' });
    }

    if (isSupabaseConfigured()) {
      // Find user in database
      const { data: user, error } = await supabase
        .from('users')
        .select('*')
        .eq('email', email)
        .eq('password', password)
        .eq('user_type', userType)
        .single();

      if (error || !user) {
        return res.status(401).json({ error: 'Invalid email, password, or user type' });
      }

      res.json({
        id: user.id,
        email: user.email,
        userType: user.user_type,
        createdAt: user.created_at
      });
    } else {
      // Fallback message
      res.status(503).json({ 
        error: 'Supabase not configured. Using localStorage authentication.' 
      });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/**
 * GET /api/auth/check - Check if user exists
 */
router.get('/check/:email', async (req, res) => {
  try {
    const { email } = req.params;

    if (isSupabaseConfigured()) {
      const { data: user } = await supabase
        .from('users')
        .select('email, user_type')
        .eq('email', email)
        .single();

      res.json({ exists: !!user, userType: user?.user_type });
    } else {
      res.json({ exists: false, message: 'Supabase not configured' });
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

export default router;
