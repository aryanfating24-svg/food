/**
 * Supabase Configuration
 * 
 * C++ Migration Notes:
 * - Use libpqxx or similar PostgreSQL C++ client
 * - Connection pooling recommended
 * - Environment variables via getenv() or config library
 */

import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.VITE_SUPABASE_URL || '';
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY || '';

let supabase = null;

if (supabaseUrl && supabaseKey) {
  supabase = createClient(supabaseUrl, supabaseKey);
}

export { supabase };

/**
 * Check if Supabase is configured
 * @returns {boolean}
 */
export function isSupabaseConfigured() {
  return supabase !== null;
}
