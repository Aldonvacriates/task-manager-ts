import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const env = (import.meta.env ?? {}) as Record<string, string | undefined>;
const supabaseUrl = env.VITE_SUPABASE_URL?.trim();
const supabaseKey = (
  env.VITE_SUPABASE_PUBLISHABLE_KEY ||
  env.VITE_SUPABASE_ANON_KEY
)?.trim();

export function isSupabaseConfigured(): boolean {
  return Boolean(supabaseUrl && supabaseKey);
}

export const supabase: SupabaseClient | null =
  supabaseUrl && supabaseKey
    ? createClient(supabaseUrl, supabaseKey, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          detectSessionInUrl: true,
        },
      })
    : null;
