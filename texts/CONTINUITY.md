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
- Chapter drafting convention: when an asset will be inserted later, leave a placeholder at the exact point in chapter Draft:
  - `[[ASSET: <type> | <short description>]]`

### State:
- Repository: `/Users/satoshi/repo/toyamarinyon/nextjs-loading-lab`
- Article outline: `texts/outline.md`
- Chapter drafts: `texts/chapters/*`

### Done:
- Added per-chapter writing scaffolding with explicit Purpose/Bridge/Repo anchors:
  - `texts/chapters/README.md`
  - `texts/chapters/*`
- Expanded `texts/outline.md` so each chapter includes Purpose/Bridge/Repo anchors.
- Added saved copy-pastable assignment messages for every chapter:
  - `texts/chapters/CHAPTER_MESSAGES.md`

### Now:
- Start drafting chapter prose in `texts/chapters/*` (write under each chapter’s **Draft** section).
- While drafting:
  - Add a concrete timeline diagram (request → `proxy.ts` → routing/rendering → `loading.tsx`/streaming).
  - Add a guided “try it” section (enable proxy + set delay, then compare 3 modes).

### Next:
- Add screenshots/gif placeholders for the three mode comparisons.
- Add a short “when to use / pitfalls” section tailored to this app’s flow (entrance → detail).
- Final editorial pass (tighten hook, remove repetition, validate claims).

### Open questions (UNCONFIRMED if needed):
- UNCONFIRMED: Where will the article be published (platform), and any required frontmatter format?

### Working set (files/ids/commands):
- `texts/outline.md`
- `texts/CONTINUITY.md`
- `texts/chapters/README.md`
- `texts/chapters/00-hook.md`
- `texts/chapters/01-why-spinner.md`
- `texts/chapters/02-next-tools.md`
- `texts/chapters/03-no-ui-gap-timeline.md`
- `texts/chapters/04-demo-overview.md`
- `texts/chapters/04a-demo-loading.md`
- `texts/chapters/04b-demo-streaming.md`
- `texts/chapters/04c-demo-overlay.md`
- `texts/chapters/05-experience-proxy.md`
- `texts/chapters/06-overlay-placement-and-control.md`
- `texts/chapters/07-when-to-use-and-pitfalls.md`
- `texts/chapters/08-takeaway.md`
- `texts/chapters/CHAPTER_MESSAGES.md`
- Repo references:
  - `proxy.ts`
  - `app/overlay/*`, `app/loading/*`, `app/streaming/*`
  - `app/api/config/route.ts`, `lib/config.ts`


