import { getBrowserSupabase } from "@/lib/supabase/browser";
import { createDemoSource } from "./demo-source";
import { createBrowserStore } from "./demo-state";
import { createSupabaseSource } from "./supabase-source";
import type { DataSource } from "./types";

let source: DataSource | null = null;

/**
 * Data source for the portals, which run in the browser. Uses Supabase with
 * the signed-in user's session when configured; otherwise the sample data
 * with the visitor's changes kept in localStorage.
 */
export function getBrowserData(): DataSource {
  if (!source) {
    const supabase = getBrowserSupabase();
    source = supabase
      ? createSupabaseSource(supabase)
      : createDemoSource(createBrowserStore(), 180);
  }
  return source;
}
