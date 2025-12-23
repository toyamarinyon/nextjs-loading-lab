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
- Drafted chapter 03 “No UI gap timeline” prose:
  - `texts/chapters/03-no-ui-gap-timeline.md` (**Draft** section)
- Drafted chapter 00 hook prose:
  - `texts/chapters/00-hook.md` (**Draft** section)
- Drafted chapter 04b “Streaming pattern” prose:
  - `texts/chapters/04b-demo-streaming.md` (**Draft** section)
- Drafted chapter 01 “Why a spinner isn’t good enough” prose:
  - `texts/chapters/01-why-spinner.md` (**Draft** section)
- Drafted chapter 05 “Experience Proxy” prose:
  - `texts/chapters/05-experience-proxy.md` (**Draft** section)
- Drafted chapter 04c “Overlay pattern” prose:
  - `texts/chapters/04c-demo-overlay.md` (**Draft** section)
- Drafted chapter 04a “Loading pattern” prose (Proxy OFF vs ON; `loading.tsx` can’t cover the No UI gap):
  - `texts/chapters/04a-demo-loading.md` (**Draft** section)
- Drafted chapter 02 “Next.js tools” prose (introduces `loading.tsx` + streaming and the shared boundary that they start only after rendering starts):
  - `texts/chapters/02-next-tools.md` (**Draft** section)
- Drafted chapter 08 “Takeaway” prose (closing summary + decision rule):
  - `texts/chapters/08-takeaway.md` (**Draft** section)
- Drafted chapter 07 “When to use (and pitfalls)” guardrails prose:
  - `texts/chapters/07-when-to-use-and-pitfalls.md` (**Draft** section)
- Bundled chapter drafts into a single unified draft and adjusted asset placeholder rhythm:
  - `texts/draft.md`

### Now:
- Insert/record the assets referenced in `texts/draft.md` (clips/screenshots/diagrams).
- Do an editorial pass for repetition and accuracy (paths, claims, and demo steps).

### Next:
- Insert/record the final assets referenced in the unified draft (clips/screenshots/diagrams).
- Final editorial pass (tighten hook, remove repetition, validate repo-path claims).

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
- `texts/draft.md` (unified draft; to be created)
- Repo references:
  - `proxy.ts`
  - `app/overlay/*`, `app/loading/*`, `app/streaming/*`
  - `app/api/config/route.ts`, `lib/config.ts`


