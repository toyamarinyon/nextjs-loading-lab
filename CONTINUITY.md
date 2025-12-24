### Goal (incl. success criteria):
- Explain and demonstrate how Next.js App Router loading UX behaves under request-level delay (proxy/middleware), comparing:
  - Overlay (instant client UI) vs route `loading.tsx` vs React Suspense streaming.
- Success criteria:
  - Same Entrance/Detail UI across 3 modes; only rendering/navigation strategy differs.
  - Entrance/Detail feels like a real “Wikipedia summary” app (user-friendly copy, form UX, and navigation), while keeping the lab’s behavior comparisons intact.
  - Entrance navigates to detail carrying the entered keyword and language (query params).
  - Detail renders a Wikipedia summary for the keyword (with sensible empty/error states).
  - Detail uses the entered text as a keyword to fetch and display a Wikipedia summary (English by default; optional language toggle via query param).
  - Runtime-configurable proxy delay toggle (via cookies) so users can feel the difference immediately.
  - Proxy delay applies to the lab detail routes (not all routes).

### Constraints/Assumptions:
- Repo is a standalone Next.js app (Next 16, React 19) with Tailwind; no external internal UI packages.
- Proxy delay must not block the config endpoint itself so the UI can always recover (enforced by scoping `proxy.ts` via `config.matcher`).
- Repository text (docs/UI copy) should be written in English.

### Key decisions:
- Implement request delay as middleware-like `proxy.ts`, controlled by cookies:
  - `proxy_enabled` = "1"/"0"
  - `proxy_delay_ms` = integer clamped to 0–30000
- Update cookies via `POST /api/config`; read via `GET /api/config`.
- Prefer real-world variability by default: Detail fetches Wikipedia live (no fixed in-app delay). Use Proxy delay only when a deterministic demo is needed.
- Keep UI identical across modes by composing shared view components:
  - `components/EntranceView`
  - `components/DetailView`
- Overlay renders inside `<main className="relative">` so it doesn’t cover header/sidebar.
- Use `proxy.ts` `config.matcher` to scope Proxy execution to only the lab detail routes:
  - `/overlay/detail/*`, `/loading/detail/*`, `/streaming/detail/*`

### State:
- Repository: `/Users/satoshi/repo/toyamarinyon/nextjs-loading-lab`

### Done:
- Confirmed repo structure and intent (3 demo modes + proxy delay config).
- Confirmed `~/*` path alias is configured in `tsconfig.json`.
- Align with Next.js 16+ file convention: use root `proxy.ts` (deprecated: `middleware.ts`).
- Replaced template `README.md` with repo-specific explanation and how-to.
- Updated `proxy.ts` so delay applies to lab detail routes only (scoped via `config.matcher`).
- Added inline documentation to `proxy.ts` explaining the Next.js v16+ `proxy.ts` convention (formerly `middleware.ts`), exports, matcher, and migration command.
- Detail uses Entrance keyword to fetch and display a Wikipedia summary (English by default, optional `lang=ja`).
- Entrance includes a small language selector (en/ja) and passes it via query params.
- Removed demo-only Detail "Section A / Section B" cards (and their skeletons) to keep Detail focused on the Wikipedia result.
- Removed the Overlay-only "Task Wikipedia Summary" card; overlay now shows only the immediate Detail shell + Wikipedia skeleton.
- Removed fixed `DETAIL_SERVER_DELAY_MS` so Detail relies on real Wikipedia latency (Proxy remains available for deterministic delay).
- Added an article-writing continuity ledger at `texts/CONTINUITY.md` and documented the two-ledger convention in `AGENTS.md`.
- Prepared chapter-by-chapter article scaffolding under `texts/chapters/*` so writers can draft with clear Purpose/Bridge context.
- Drafted chapter 04c “Overlay pattern” prose:
  - `texts/chapters/04c-demo-overlay.md` (**Draft** section)
- Drafted chapter 01 “Why a spinner isn’t good enough” prose:
  - `texts/chapters/01-why-spinner.md` (**Draft** section)
- Drafted chapter 05 “Experience Proxy” prose:
  - `texts/chapters/05-experience-proxy.md` (**Draft** section)
- Drafted chapter 02 “Next.js tools” prose (introduces `loading.tsx` + streaming and the shared boundary that they start only after rendering starts):
  - `texts/chapters/02-next-tools.md` (**Draft** section)
- Drafted chapter 04a “Loading pattern” prose (Proxy OFF vs ON; `loading.tsx` can’t cover the No UI gap):
  - `texts/chapters/04a-demo-loading.md` (**Draft** section)
- Drafted chapter 04b “Streaming pattern” prose (Proxy OFF vs ON; streaming improves after start, but can’t cover the No UI gap under `proxy.ts` delay):
  - `texts/chapters/04b-demo-streaming.md` (**Draft** section)
- Drafted chapter 08 “Takeaway” prose (closing summary + decision rule):
  - `texts/chapters/08-takeaway.md` (**Draft** section)
- Drafted chapter 07 “When to use (and pitfalls)” guardrails prose:
  - `texts/chapters/07-when-to-use-and-pitfalls.md` (**Draft** section)
- Created a unified article draft and rebalanced asset placeholders:
  - `texts/draft.md`
- Renamed the UI label "Overlay" → "Optimistic Transition" (sidebar/Home/mode label/overlay copy; route remains `/overlay`).
- Reordered sidebar menu so `loading.tsx` and Streaming appear above Optimistic Transition (for narrative flow).

### Now:
- Insert/record the assets referenced in `texts/draft.md` (clips/screenshots/diagrams).
- Editorial pass: remove repetition, verify repo-path claims, tighten the hook and takeaways.

### Next:
- Publish formatting (UNCONFIRMED: frontmatter/platform requirements) + final proofread.

### Open questions (UNCONFIRMED if needed):
- (none)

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
- Article writing:
  - `texts/outline.md`
  - `texts/CONTINUITY.md`
  - `texts/chapters/*`
  - `texts/chapters/CHAPTER_MESSAGES.md`
  - `texts/chapters/04-demo-overview.md`

