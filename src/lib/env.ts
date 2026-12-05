/**
 * Environment access in one place.
 *
 * When the Supabase variables are missing the app runs in demo mode:
 * sample data from `src/data`, a cookie-based demo session, and mutations
 * kept in the visitor's browser.
 */
export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const isSupabaseConfigured =
  /^https?:\/\//.test(supabaseUrl) && supabaseAnonKey.length > 0;

export const isDemoMode = !isSupabaseConfigured;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000")
).replace(/\/$/, "");
