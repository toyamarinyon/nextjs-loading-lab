### Goal (incl. success criteria):
- Explain and demonstrate how Next.js App Router loading UX behaves under request-level delay (proxy/middleware), comparing:
  - Overlay (instant client UI) vs route `loading.tsx` vs React Suspense streaming.
- Success criteria:
  - Same Entrance/Detail UI across 3 modes; only rendering/navigation strategy differs.
  - Runtime-configurable proxy delay toggle (via cookies) so users can feel the difference immediately.

### Constraints/Assumptions:
- Repo is a standalone Next.js app (Next 16, React 19) with Tailwind; no external internal UI packages.
- Proxy delay must not block the config endpoint itself so the UI can always recover.

### Key decisions:
- Implement request delay as middleware-like `proxy.ts`, controlled by cookies:
  - `proxy_enabled` = "1"/"0"
  - `proxy_delay_ms` = integer clamped to 0–30000
- Update cookies via `POST /api/config`; read via `GET /api/config`.
- Keep UI identical across modes by composing shared view components:
  - `components/EntranceView`
  - `components/DetailView`
- Overlay renders inside `<main className="relative">` so it doesn’t cover header/sidebar.

### State:
- Repository: `/Users/satoshi/repo/toyamarinyon/nextjs-loading-lab`

### Done:
- Confirmed repo structure and intent (3 demo modes + proxy delay config).

### Now:
- Answer “what this repo is trying to do” with pointers to the main routes/components.

### Next:
- (Optional) Replace default `README.md` with a repo-specific explanation and steps to reproduce.

### Open questions (UNCONFIRMED if needed):
- UNCONFIRMED: Whether this repo expects the `~/` TS path alias everywhere (seems used; verify in `tsconfig.json` if needed).

### Working set (files/ids/commands):
- Routes:
  - `app/page.tsx`
  - `app/overlay/*`, `app/loading/*`, `app/streaming/*`
- Proxy/config:
  - `proxy.ts`
  - `app/api/config/route.ts`
  - `lib/config.ts`
- Shared UI:
  - `components/entrance-view.tsx`
  - `components/detail-view.tsx`
  - `components/overlay.tsx`
  - `components/settings-panel.tsx`

