// Supabase client stub
import { createClient } from '@supabase/supabase-js';

let supabaseClient: SupabaseClient | null = null;

export const initSupabase = (key: string) => {
  const url = `https://your-project.supabase.co`;
  return createClient(url, key);
};

export const useQuery = (queryKey: string) => {
  // Placeholder for query execution
  return { data: {} };
};