# 2) Next.js is great at smooth transitions—until it isn’t

## Purpose
- Establish the baseline mental model: what App Router transitions can do, and when they run.

## Bridge
- Previous: spinner isn’t the right experience at entrances.
- Next: show the sharp edge—request-level delay happens *before* render can start.

## Key points (must hit)
- `loading.tsx` is route-level “render-time” UI.
- Streaming (Suspense) is “render progressively once the response starts”.
- Both require that Next.js has started rendering the destination response.

## Assets / demo notes
- Optionally: a small diagram showing “render-time vs request-time”.

## Repo references (cite these)
- `app/loading/detail/loading.tsx`
- `app/streaming/detail/page.tsx`

## Draft
[[ASSET: diagram | Optional: “before start” vs “after start” boundary for loading.tsx & streaming]]

If you’ve used the App Router for a bit, you’ve probably felt how *good* it can be at transitions.
You click a link, the URL changes, and you immediately get some kind of feedback instead of staring at a frozen screen.

That’s not magic—it’s two concrete tools that run at **render time**:

### `loading.tsx`: route render-time loading UI
In App Router, you can add a `loading.tsx` file next to a route segment. When navigation enters that segment and Next.js starts rendering the destination, Next can show this component as the segment’s “loading state” while the real UI is still being prepared.

The important part is *when it starts*:

- **Start point**: `loading.tsx` can only appear once Next.js has begun rendering the destination route segment.
- **What it’s great at**: covering “the render is happening, data is being fetched, components are being prepared” time with intentional UI.

It’s not a global spinner. It’s scoped, colocated UI that exists *because* the destination route is actively rendering.

### Streaming: progressive rendering once the response starts
The other tool is React’s streaming model (typically via Suspense boundaries). Instead of waiting for *everything* to be ready, the server can send HTML progressively: the parts that are ready render first, and the slower parts fill in later.

Again, the key part is the start condition:

- **Start point**: streaming only begins after the server has started producing the destination response (i.e., once it’s actually rendering and can start sending bytes).
- **What it’s great at**: letting users see “something real” sooner—layout, headings, stable chrome—while slower sections continue to load.

### One boundary to remember
Both `loading.tsx` and streaming are incredibly useful—but they share the same boundary:

**They only help after rendering starts.**

If the destination hasn’t started rendering yet, there’s nothing to show: no route segment to render `loading.tsx`, and no response to stream.

Keep that boundary in mind. In the next chapter, we’ll hit a case where it matters more than you’d expect.


