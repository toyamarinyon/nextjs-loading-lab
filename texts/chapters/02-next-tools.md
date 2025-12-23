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

(Write the chapter prose here.)


