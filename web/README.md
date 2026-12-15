# SAA 2025 — Front-End

Next.js 16 (App Router) front end for Sun* Annual Awards 2025. Screens use mock data; only sign-in is real,
through Supabase Auth with Google OAuth.

## Getting started

```bash
cp .env.example .env.local   # then fill in the Supabase values (see below)
npm install
npm run dev                  # http://localhost:3000
```

Without `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` every page request fails
with an error naming the missing variables.

## Authentication

- `/login` → "LOGIN With Google" → Google → Supabase → `/auth/callback` → `/` (Homepage SAA; the web Login spec says `/todo`, but no such screen exists and the iOS Login spec says Home).
  Every Google account may sign in; no domain restriction.
- Public routes: `/login`, `/countdown`, `/auth/callback`. Everything else needs a session; `proxy.ts`
  refreshes the session cookie on each request and redirects to `/login`, and every protected page
  checks the user again on the server (`lib/auth/require-user.ts`).
- A signed-in user who opens `/login` is sent to `/`.
- Failed or cancelled sign-in → `/login?error=auth_failed`; an expired or revoked session →
  `/login?error=session_expired`. Messages follow the VN/EN language setting.
- Sign out: account menu in the header → "Đăng xuất" / "Sign out" (server action).

### 1. Create the Google OAuth client

1. Google Cloud Console → APIs & Services → **OAuth consent screen**: configure it (External or Internal).
2. **Credentials → Create credentials → OAuth client ID**, type **Web application**.
3. **Authorized JavaScript origins**: `http://localhost:3000` and your production origin.
4. **Authorized redirect URIs**: `https://<your-project-ref>.supabase.co/auth/v1/callback`
   (Supabase shows the exact value in the Google provider panel).
5. Keep the Client ID and Client secret for the next step. They go into Supabase, never into this repo.

### 2. Configure Supabase

1. Create a project at <https://supabase.com/dashboard>.
2. **Authentication → Sign In / Providers → Google**: enable it, paste the Client ID and Client secret.
3. **Authentication → URL Configuration**:
   - Site URL: your production origin (or `http://localhost:3000` for local only).
   - Redirect URLs: add `http://localhost:3000/auth/callback` and `https://<your-domain>/auth/callback`.
4. **Project Settings → API**: copy the Project URL and the publishable (or anon) key into `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://<your-project-ref>.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<publishable-or-anon-key>
```

Both values are public by design. Do not add a `service_role` / secret key: the app does not use one.

### 3. Check it

Run `npm run dev`, open `http://localhost:3000` (you land on `/login`), sign in with Google and confirm you
reach the homepage, then sign out from the header account menu.

## Commands

| Task | Command |
|---|---|
| Dev server | `npm run dev` |
| Type check | `npx tsc --noEmit` |
| Build | `npm run build` |
| Lint | `npm run lint` |
| E2E | `npx playwright test` |

E2E tests start their own `next dev` on port 3100 plus a local fake Supabase Auth server
(`tests/e2e/support/`), so they need no real Supabase project. Next 16 allows one `next dev` per folder:
stop your own dev server before running them.
