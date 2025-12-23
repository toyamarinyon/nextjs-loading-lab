### Title
Why Next.js loading.tsx Is Not Showing with middleware / proxy.ts delay (App Router) — and a Better UX Pattern

### Outline (chapter-level)

#### 0) Hook: the “instant” Playground experience
Show the short capture video first.
Frame why this moment (first successful run) matters for product adoption/LTV.
Promise: we’ll reproduce the gap and explain the design that fixes it.

**Purpose**
- Create desire + curiosity: “Why does my *smooth* Next.js transition sometimes show nothing?”
- Set expectations: we’ll reproduce the “No UI gap”, explain the timeline, and provide a practical pattern (Overlay).

**Bridge**
- Previous: none (opening).
- Next: explain why a generic spinner is insufficient for *entrance* UX.

**What the reader should take away**
- The problem is not “slow page”—it’s the lack of *any* UI before Next.js can render the destination.

**Assets**
- Short clip (proxy delay ON) showing a click → dead air → destination.

#### 1) Why a spinner isn’t good enough here (brief aside)
A spinner is easy, but it doesn’t “reward” the user at the product entrance.
The entrance interaction should feel like “the next screen started,” not “a button is busy.”

**Purpose**
- Reframe the UX bar: “busy” indicators vs “destination-like” feedback.

**Bridge**
- Previous: hook established the pain.
- Next: introduce what Next.js already offers (loading.tsx + streaming) and why they *usually* feel great.

**What the reader should take away**
- The UX goal is *continuity*: the user should feel the next screen has started, not that the current screen is waiting.

#### 2) Next.js is great at smooth transitions—until it isn’t
Introduce App Router tools: loading.tsx and streaming (Suspense).
Key nuance: these work after Next.js starts rendering the destination response.

**Purpose**
- Establish the baseline mental model: what `loading.tsx` and streaming can do (and when they run).

**Bridge**
- Previous: spinner isn’t the right experience at entrances.
- Next: show the sharp edge—request-level delay happens *before* render can start.

**Repo anchors to reference**
- `app/loading/detail/loading.tsx` (route loading UI)
- `app/streaming/detail/page.tsx` (streaming demo route)

#### 3) The surprise: loading.tsx and streaming don’t start under middleware / proxy.ts delay
Explain the timeline: request → middleware/proxy → routing/rendering → loading.tsx/streaming.
Therefore, slow proxy creates a “No UI gap” that Next.js can’t cover.

**Purpose**
- Make the “No UI gap” unavoidable and mechanically clear with a timeline.

**Bridge**
- Previous: tools exist, but they have a start point.
- Next: introduce the demo app so readers can *feel* the difference in minutes.

**What to include**
- A simple timeline diagram: request → `proxy.ts` delay → Next begins routing/rendering → `loading.tsx`/streaming.

**Repo anchors to reference**
- `proxy.ts` (request-level delay)
- `app/api/config/route.ts` + `lib/config.ts` (cookie-controlled config)

#### 4) Demo app: Wikipedia Summary Viewer (same UI, three implementations)
Describe the demo and the settings panel (enable/disable proxy + delay ms).
Goal: make the difference felt by hand, not just understood conceptually.

**Purpose**
- Give a reproducible playground: same UI, different navigation/render strategies.

**Bridge**
- Previous: we know the timeline; now we validate it with a demo.
- Next: run the same journey in 3 modes and observe what changes.

**Repo anchors to reference**
- Routes: `app/loading/*`, `app/streaming/*`, `app/overlay/*`
- Shared UI: `components/entrance-view.tsx`, `components/detail-view.tsx`
- Settings: `components/settings-panel.tsx`

#### 4-1) Loading pattern
Show proxy off (feels great).
Show proxy on (No UI gap appears before loading.tsx).

**Purpose**
- Demonstrate that `loading.tsx` is *route-render-time* feedback, not request-time feedback.

**Bridge**
- Previous: demo setup.
- Next: streaming improves progressive rendering but still can’t start before proxy delay.

**Repo anchors to reference**
- `app/loading/detail/loading.tsx`
- `app/loading/detail/page.tsx`

#### 4-2) Streaming pattern
Show proxy off (shell first, sections stream in).
Show proxy on (same No UI gap; streaming can’t start).

**Purpose**
- Show the “best case” of streaming and its limits under request-time delay.

**Bridge**
- Previous: loading.tsx case.
- Next: introduce overlay to fill the gap *before* Next can render.

**Repo anchors to reference**
- `app/streaming/detail/page.tsx`

#### 4-3) Overlay pattern
Show proxy on (immediate “destination-like” UI appears).
Key claim: it fills the No UI gap before Next.js can render anything.

**Purpose**
- Prove the pattern: a persistent client UI can cover the “dead air” period.

**Bridge**
- Previous: streaming still starts too late under proxy delay.
- Next: name the pattern (“Experience Proxy”) and define the design rules.

**Repo anchors to reference**
- `app/overlay/detail/page.tsx`
- `components/overlay.tsx`

#### 5) The core implementation idea: “experience proxy”
Define: the overlay is a proxy of the final user experience, not just a loader.
Design rule: the early UI should closely match the final layout/content so the transition feels seamless.

**Purpose**
- Turn a hack into a reusable design pattern with clear constraints.

**Bridge**
- Previous: overlay works; now explain *why it feels good*.
- Next: placement/control: where overlay must live and how it stays mounted.

#### 6) Where overlay must live: layout-level + store-driven control
If overlay lives in page.tsx, it unmounts on navigation.
Put it in layout.tsx so it persists across navigations within the segment.
Control visibility/content via a store (Context/Zustand): page triggers → store updates → layout overlay renders.

**Purpose**
- Give actionable implementation guidance: avoid unmount, avoid flicker, centralize control.

**Bridge**
- Previous: pattern definition.
- Next: caveats—when to use it, and pitfalls you must handle.

**Repo anchors to reference**
- `app/layout.tsx`
- `components/overlay.tsx`
- `components/mode.ts` (if relevant to navigation mode)

#### 7) When to use this pattern (and pitfalls)
Best for entrances: task creation, generation, checkout-like flows.
Pitfalls: failure states, double-submit, ensuring overlay is dismissed correctly, avoiding “lying” UI.

**Purpose**
- Prevent misuse and provide guardrails.

**Bridge**
- Previous: how to implement.
- Next: summarize the core lesson and decision tree.

#### 8) Takeaway
Next.js improves “after start” transitions.
middleware / proxy.ts can block “before start.”
The Experience Proxy Pattern fills that gap: “show the destination first.”

**Purpose**
- Condense the mental model and make the takeaway sticky.

**Bridge**
- Previous: pitfalls/when-to-use.
- Next: none (close).
