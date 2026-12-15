"use server";

import { redirect } from "next/navigation";
import { ROUTES } from "@/lib/site-routes";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export async function signOut(): Promise<void> {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut({ scope: "local" });
  redirect(ROUTES.login);
}
