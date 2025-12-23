### Title
Why Next.js loading.tsx Is Not Showing with middleware / proxy.ts delay (App Router) — and a Better UX Pattern

### Outline (chapter-level)

#### 0) Hook: the “instant” Playground experience
Show the short capture video first.
Frame why this moment (first successful run) matters for product adoption/LTV.
Promise: we’ll reproduce the gap and explain the design that fixes it.

#### 1) Why a spinner isn’t good enough here (brief aside)
A spinner is easy, but it doesn’t “reward” the user at the product entrance.
The entrance interaction should feel like “the next screen started,” not “a button is busy.”

#### 2) Next.js is great at smooth transitions—until it isn’t
Introduce App Router tools: loading.tsx and streaming (Suspense).
Key nuance: these work after Next.js starts rendering the destination response.

#### 3) The surprise: loading.tsx and streaming don’t start under middleware / proxy.ts delay
Explain the timeline: request → middleware/proxy → routing/rendering → loading.tsx/streaming.
Therefore, slow proxy creates a “No UI gap” that Next.js can’t cover.

#### 4) Demo app: Wikipedia Summary Viewer (same UI, three implementations)
Describe the demo and the settings panel (enable/disable proxy + delay ms).
Goal: make the difference felt by hand, not just understood conceptually.

#### 4-1) Loading pattern
Show proxy off (feels great).
Show proxy on (No UI gap appears before loading.tsx).

#### 4-2) Streaming pattern
Show proxy off (shell first, sections stream in).
Show proxy on (same No UI gap; streaming can’t start).

#### 4-3) Overlay pattern
Show proxy on (immediate “destination-like” UI appears).
Key claim: it fills the No UI gap before Next.js can render anything.

#### 5) The core implementation idea: “experience proxy”
Define: the overlay is a proxy of the final user experience, not just a loader.
Design rule: the early UI should closely match the final layout/content so the transition feels seamless.

#### 6) Where overlay must live: layout-level + store-driven control
If overlay lives in page.tsx, it unmounts on navigation.
Put it in layout.tsx so it persists across navigations within the segment.
Control visibility/content via a store (Context/Zustand): page triggers → store updates → layout overlay renders.

#### 7) When to use this pattern (and pitfalls)
Best for entrances: task creation, generation, checkout-like flows.
Pitfalls: failure states, double-submit, ensuring overlay is dismissed correctly, avoiding “lying” UI.

#### 8) Takeaway
Next.js improves “after start” transitions.
middleware / proxy.ts can block “before start.”
The Experience Proxy Pattern fills that gap: “show the destination first.”
