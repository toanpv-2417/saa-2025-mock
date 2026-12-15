import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseEnv } from "./supabase-env";

export function createSupabaseBrowserClient() {
  const { url, publishableKey } = getSupabaseEnv();
  return createBrowserClient(url, publishableKey);
}
