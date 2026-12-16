# AGENTS.md

News app ("The Citizen Times"): Preact + Vite frontend, Supabase backend. No monorepo, no workspaces.

## Behavior

- If changes are made that effects how the ui should look always check it out visually with a screenshot. If it does not look like it should iterate until it does.

## Commands

- `npm run dev` — Vite dev server with `--host` (exposed on the LAN).
- `npm run build` — `tsc -b && vite build`. tsconfig is `strict` with `noUnusedLocals`/`noUnusedParameters`, so unused vars fail the build.
- `npm test` — Vitest (`vitest run`).
- `npm run format` — Prettier with `prettier-plugin-tailwindcss` (auto-sorts Tailwind classes). Run after edits; there is no linter and no CI, so `build` + `test` are the gates.
- `npm run gen:types` — regenerates `src/supa-types.ts` from the live schema (Supabase CLI via npx, project ref hardcoded). Run after any schema change.

## Gotchas

- **Preact, not React.** `react`/`react-dom` imports are aliased to `preact/compat` (tsconfig.app.json `paths`, `jsxImportSource: "preact"`). Never install real `react`/`react-dom`.
- **Required env:** `.env` (gitignored; copy `.env.example`) must define `VITE_PUBLIC_SUPABASE_URL` and `VITE_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY`, read in `src/supa-base-client.ts`. Without it the app can't load Supabase at all.
- **Auth gate:** `src/app.tsx` renders the Supabase Auth UI (google/facebook/github) until a session exists, then the app.
- **Routing** is preact-iso inside `src/pages/LandingPage.tsx`: `/humor-news` (default), `/post-news`, `/user-settings`, `/user-algorithm`.
- **State:** `@preact/signals` in `src/state/globalState.tsx`, auto-persisted to localStorage/sessionStorage (`postFormSignal`, `userFormSettings`, `algorithmSignal`). News and ads data there is **mock** — real backend is planned (root `notes`).
- **Data writes** go through react-query `useMutation` + Supabase client directly in pages (`PostNewsPage`, `UserSettings`, `AlgorithmPage`).
- **Typed Supabase client:** `src/supa-base-client.ts` is `createClient<Database>` with types from `src/supa-types.ts` — generated, never hand-edit; query/column typos fail `npm run build`. Schema lives in cloud project `ighbepjymvvjtjqhyzjq` (tables `Posts`, `user_settings`); `supabase/` is CLI-initialized with the initial schema in `supabase/migrations/` — change the cloud schema via SQL, then `db pull --remote --yes` and `gen:types` to sync.
- `public/_redirects` (`/* /index.html 200`) is the Netlify SPA fallback — deployment target.

## Docs

- Root `readme`: library links and research references; `notes` and `src/notes`: TODO lists.
- `license` is a custom restrictive agreement (read-only + contributed code becomes licensor's property; no commercial use).
