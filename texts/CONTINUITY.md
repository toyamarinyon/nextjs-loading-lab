### Goal (incl. success criteria):
- Write a blog post (based on `texts/outline.md`) that uses this repository’s sample app to explain:
  - Why Next.js App Router `loading.tsx` and streaming (Suspense) can’t cover request-level delays caused by `proxy.ts` (middleware stage).
  - A better UX pattern: the “Experience Proxy” overlay that fills the “No UI gap”.
- Success criteria:
  - Readers can reproduce the issue locally using this repo and understand the request/rendering timeline.
  - The post includes a clear demo narrative: same app, three modes (Loading / Streaming / Overlay), with an observable difference under proxy delay.
  - The post provides an actionable implementation takeaway (where the overlay lives, how it’s controlled, and pitfalls).

### Constraints/Assumptions:
- Target audience: engineers familiar with React/Next.js basics; new to App Router UX nuances.
- Writing language: English (align with repo docs/UI).
- The blog should reference repo paths and behavior accurately; do not invent features that aren’t in the codebase.

### Key decisions:
- Structure follows `texts/outline.md` (chapter-level), but examples should be grounded in the current app routes:
  - `/loading/*`, `/streaming/*`, `/overlay/*`
  - request delay via root `proxy.ts`, configured by `/api/config` (cookies)
- Use the term “No UI gap” consistently:
  - The gap occurs **before** Next.js begins rendering the destination response.
  - Therefore route-level `loading.tsx` and streaming can’t show yet.

### State:
- Repository: `/Users/satoshi/repo/toyamarinyon/nextjs-loading-lab`
- Article outline: `texts/outline.md`

### Done:
- (none)

### Now:
- Convert `texts/outline.md` into a full draft with:
  - a concrete timeline diagram (request → `proxy.ts` → routing/rendering → `loading.tsx`/streaming)
  - a guided “try it” section (enable proxy + set delay, then compare 3 modes)

### Next:
- Add screenshots/gif placeholders for the three mode comparisons.
- Add a short “when to use / pitfalls” section tailored to this app’s flow (entrance → detail).
- Final editorial pass (tighten hook, remove repetition, validate claims).

### Open questions (UNCONFIRMED if needed):
- UNCONFIRMED: Where will the article be published (platform), and any required frontmatter format?

### Working set (files/ids/commands):
- `texts/outline.md`
- `texts/CONTINUITY.md`
- Repo references:
  - `proxy.ts`
  - `app/overlay/*`, `app/loading/*`, `app/streaming/*`
  - `app/api/config/route.ts`, `lib/config.ts`


