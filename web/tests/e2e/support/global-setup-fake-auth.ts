import { startFakeSupabaseAuthServer } from "./fake-supabase-auth-server";

export default async function globalSetup() {
  return startFakeSupabaseAuthServer();
}
