import { redirect } from "next/navigation";
import { cache } from "react";
import { ROUTES } from "@/lib/site-routes";
import { createSupabaseServerClient } from "@/lib/supabase/server-client";
import type { SessionUser } from "@/types/auth";

function metadataString(metadata: Record<string, unknown> | undefined, ...keys: string[]): string | undefined {
  for (const key of keys) {
    const value = metadata?.[key];
    if (typeof value === "string" && value.trim()) return value.trim();
  }
  return undefined;
}

function httpsUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  try {
    return new URL(value).protocol === "https:" ? value : undefined;
  } catch {
    return undefined;
  }
}

export const requireUser = cache(async (): Promise<SessionUser> => {
  const supabase = await createSupabaseServerClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims.sub) redirect(ROUTES.login);
  const metadata = data.claims.user_metadata;
  return {
    id: data.claims.sub,
    email: data.claims.email,
    name: metadataString(metadata, "full_name", "name"),
    avatarUrl: httpsUrl(metadataString(metadata, "avatar_url", "picture")),
  };
});
