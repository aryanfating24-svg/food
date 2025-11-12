-- Supabase Database Schema for Food Ordering System
-- Run this in your Supabase SQL Editor

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id BIGSERIAL PRIMARY KEY,
  email TEXT NOT NULL UNIQUE,
  password TEXT NOT NULL,
  user_type TEXT NOT NULL CHECK (user_type IN ('customer', 'admin')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Insert demo accounts
INSERT INTO users (email, password, user_type) VALUES
  ('admin@food.com', 'admin123', 'admin'),
  ('customer@food.com', 'customer123', 'customer')
ON CONFLICT (email) DO NOTHING;

-- Index for faster lookups
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL UNIQUE,
  customer_name TEXT NOT NULL,
  is_vip BOOLEAN DEFAULT FALSE,
  status TEXT NOT NULL CHECK (status IN ('pending', 'preparing', 'completed', 'cancelled')),
  total_amount DECIMAL(10, 2) NOT NULL,
  items JSONB NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  queued_at TIMESTAMPTZ,
  started_at TIMESTAMPTZ,
  completed_at TIMESTAMPTZ,
  cancelled_at TIMESTAMPTZ
);

-- Simulation events table (for admin monitoring)
CREATE TABLE IF NOT EXISTS simulation_events (
  id BIGSERIAL PRIMARY KEY,
  event_type TEXT NOT NULL,
  tick_number INTEGER,
  data JSONB,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_orders_status ON orders(status);
CREATE INDEX IF NOT EXISTS idx_orders_is_vip ON orders(is_vip);
CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_simulation_events_tick ON simulation_events(tick_number);
CREATE INDEX IF NOT EXISTS idx_simulation_events_created_at ON simulation_events(created_at DESC);

-- Enable Row Level Security (optional, for production)
-- ALTER TABLE orders ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE simulation_events ENABLE ROW LEVEL SECURITY;

-- Create policies (optional, adjust based on your auth requirements)
-- CREATE POLICY "Allow public read access" ON orders FOR SELECT USING (true);
-- CREATE POLICY "Allow public insert access" ON orders FOR INSERT WITH CHECK (true);
-- CREATE POLICY "Allow public update access" ON orders FOR UPDATE USING (true);

-- Comments for documentation
COMMENT ON TABLE users IS 'Stores user accounts for authentication (customers and admins)';
COMMENT ON TABLE orders IS 'Stores all food orders with their lifecycle states';
COMMENT ON TABLE simulation_events IS 'Logs simulation tick events for monitoring and analytics';
COMMENT ON COLUMN orders.order_id IS 'Application-level order ID (matches in-memory DSA structures)';
COMMENT ON COLUMN orders.items IS 'JSON array of order items with name, price, quantity';
COMMENT ON COLUMN simulation_events.data IS 'JSON data containing tick results (moved, completed orders)';
