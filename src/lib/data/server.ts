import "server-only";
import { getPublicSupabase } from "@/lib/supabase/server";
import { createDemoSource } from "./demo-source";
import { createSeedStore } from "./demo-state";
import { createSupabaseSource } from "./supabase-source";
import type { DataSource } from "./types";

/**
 * Data source for server-rendered public pages (catalogue, instructors,
 * webinars). Uses Supabase when configured, otherwise the sample data.
 */
export function getPublicData(): DataSource {
  const supabase = getPublicSupabase();
  return supabase ? createSupabaseSource(supabase) : createDemoSource(createSeedStore());
}

/**
 * Run a public read and fall back to an empty result if the backend is
 * unreachable, so a database outage degrades pages instead of breaking them.
 */
export async function loadPublic<T>(
  read: (data: DataSource) => Promise<T>,
  fallback: T,
): Promise<T> {
  try {
    return await read(getPublicData());
  } catch (error) {
    console.error("Public data request failed:", error);
    return fallback;
  }
}
