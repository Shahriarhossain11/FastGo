
import { createClient } from '@supabase/supabase-js';

const getEnvVar = (key: string, fallback: string): string => {
  try {
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
      return process.env[key] as string;
    }
  } catch (e) {}
  return fallback;
};

// Use dummy but valid URL format if key is missing to prevent crash
const supabaseUrl = getEnvVar('VITE_SUPABASE_URL', 'https://placeholder-project.supabase.co');
const supabaseAnonKey = getEnvVar('VITE_SUPABASE_ANON_KEY', 'placeholder-key');

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
