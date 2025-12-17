
import { createClient } from '@supabase/supabase-js';

// These will be pulled from Vercel Environment Variables
const supabaseUrl = (window as any).process?.env?.VITE_SUPABASE_URL || 'https://your-project.supabase.co';
const supabaseAnonKey = (window as any).process?.env?.VITE_SUPABASE_ANON_KEY || 'your-anon-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

/**
 * SQL SCHEMA FOR SUPABASE (Copy and run this in Supabase SQL Editor)
 * 
 * -- 1. Create Orders Table
 * CREATE TABLE orders (
 *   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 *   customer_name TEXT NOT NULL,
 *   restaurant_name TEXT NOT NULL,
 *   total NUMERIC NOT NULL,
 *   status TEXT DEFAULT 'PENDING',
 *   rider_name TEXT,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
 * );
 * 
 * -- 2. Create Riders Table
 * CREATE TABLE riders (
 *   id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
 *   name TEXT NOT NULL,
 *   status TEXT DEFAULT 'inactive',
 *   wallet NUMERIC DEFAULT 0,
 *   last_location GEOMETRY(POINT, 4326)
 * );
 * 
 * -- 3. Enable Real-time for Orders
 * alter publication supabase_realtime add table orders;
 */
