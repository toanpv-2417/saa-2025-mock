import { redirect } from "next/navigation";
import { cache } from "react";
import { ROUTES } from "@/lib/site-routes";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";

export const requireUser = cache(async (): Promise<{ id: string; email?: string }> => {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims.sub) redirect(ROUTES.login);
  return { id: data.claims.sub, email: data.claims.email };
});
