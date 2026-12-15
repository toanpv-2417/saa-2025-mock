# SAA 2025 — Front-End Mock

Front-End mock of SAA 2025. UI is built from MoMorph specs and the Figma design, with mock data.
The one real integration is sign-in: Supabase Auth with Google OAuth (see `web/README.md`).
No other backend, no database tables, no other real API calls.

## Repository layout

```
saa-2025-mock/
├── CLAUDE.md            # this file
├── .mcp.json            # project MCP servers (figma-mcp-rust)
└── web/                 # ALL front-end source code lives here
    ├── app/             # Next.js App Router (routes, layouts, globals.css)
    ├── public/          # static assets
    ├── AGENTS.md        # Next.js agent rules (managed by `next dev`, keep committed)
    └── package.json
```

Never put front-end source outside `web/`. Run all npm/npx commands from `web/`.

## Tech stack (as installed)

- Next.js **16.5** (App Router) with `cacheComponents` and `partialPrefetching` on, Turbopack
- React **19.3**, TypeScript 5 (`strict: true`), path alias `@/*` → `web/*`
- Tailwind CSS **v4** (CSS-first config: `@import "tailwindcss"` + `@theme` in `app/globals.css`, no `tailwind.config.js`)
- ESLint 10 with `eslint-config-next` (core-web-vitals + typescript)
- Node 20

**Next.js 16 differs from older versions.** Before using a Next API, read the matching guide in
`web/node_modules/next/dist/docs/` (see `web/AGENTS.md`). Heed deprecation notices.

## Commands (from `web/`)

| Task | Command |
|---|---|
| Dev server | `npm run dev` (http://localhost:3000) |
| Build / type check | `npm run build` (also `npx tsc --noEmit`) |
| Lint | `npm run lint` |
| E2E / visual | `npx playwright test` (own dev server on :3100 + fake Supabase Auth; stop your `npm run dev` first) |

## Conventions

### Structure (target, created as screens are built)

```
web/
├── app/                      # routes only; pages stay thin and compose components
├── components/
│   ├── ui/                   # generic reusable primitives (button, input, icon, card…)
│   └── <feature>/            # screen/feature-specific sections
├── lib/
│   ├── mock-data/            # typed mock data, one file per domain
│   └── services/             # mock "API" functions returning mock data (async, typed)
├── types/                    # shared TypeScript types / interfaces
├── public/assets/            # images/icons exported from Figma/MoMorph
└── tests/e2e/                # Playwright specs and visual baselines
```

### Code rules

- Files in kebab-case (`award-card.tsx`), components exported in PascalCase; keep files under ~200 lines.
- Server Components by default; add `"use client"` only for interactivity/state.
- Build reusable components first; screens compose them. No duplicated markup across screens.
- Strict TypeScript: no `any`, typed props, typed mock data shared via `types/`.
- Mock data only for features: components read through `lib/services/*` (never hardcode data in JSX), so a
  real API could replace it later without touching UI. Supabase is used for auth only (`lib/supabase/`,
  `lib/auth/`, `proxy.ts`); only the public `NEXT_PUBLIC_SUPABASE_*` values, never a service-role key.
- Protected routes: everything except `/login`, `/countdown`, `/auth/callback`. Enforce on the server
  (`proxy.ts` + `requireUser()`), never by client checks alone.
- Styling with Tailwind utilities; design tokens (colors, fonts, spacing, radii) defined once in
  `app/globals.css` `@theme`, taken from the Figma/MoMorph variables — no ad-hoc hex values in components.
- Use `next/image` for images and `next/font` for fonts.
- Accessibility: semantic HTML, alt text, labelled controls, visible focus states.

### Responsive design

- Mobile-first Tailwind breakpoints (`sm`/`md`/`lg`/`xl`); match the Figma desktop frame at its width
  and the mobile/tablet frames if the design provides them, otherwise degrade gracefully.
- No horizontal scroll at 375px width.

## Design sources (MCP)

| Server | Scope | Use |
|---|---|---|
| `momorph` | user/project (`~/.claude.json`), write scope, project **"SAA 2025 - Internal Live Coding"** | Primary spec source: screens, frame node trees, styles, variables, screen specs, frame images |
| `figma-mcp-rust` | `.mcp.json` | Direct Figma read/write; requires the companion plugin running in Figma Desktop |
| `playwright` | user/project | Browser checks: screenshots and visual comparison against MoMorph frame images |
| `claude.ai Figma` | connector | Needs authentication before use |

### MoMorph workflow

- A screen is referenced as `https://momorph.ai/files/{fileKey}/screens/{screenId}`.
- Implement MoMorph screens with the `tkm:momorph-implement-design` skill / `momorph-ui-implementer`
  agent, following its `references/momorph-workflow.md` (clarification gate, test policy, delegation).
- Read the spec (`get_frame_overview`, `get_frame_node_tree`, `list_frame_styles`, `list_file_variables`,
  `download_screen_spec`) before writing UI; take exact sizes, colors, typography from it.
- Read-only by default: do not modify MoMorph or Figma data unless explicitly asked.

## Validation

- After each change: `npx tsc --noEmit` (or `npm run build`) must pass.
- Each implemented screen gets a Playwright check in `web/tests/e2e/`: renders, key elements visible,
  responsive viewports (375 / 768 / 1440), and a visual comparison against the MoMorph/Figma frame image.
- Never loosen assertions or update baselines just to make a check pass.

## Workflow

- Implement one screen at a time, only when instructed.
- Commit messages: conventional commits, no secrets committed.
