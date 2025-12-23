# 3) The surprise: loading.tsx and streaming don’t start under middleware / proxy.ts delay

## Purpose
- Make the “No UI gap” unavoidable and mechanically clear with a timeline.

## Bridge
- Previous: Next.js tools work after render starts.
- Next: introduce the demo app so readers can *feel* the difference quickly.

## Key points (must hit)
- Timeline: request → `proxy.ts` delay → routing/rendering begins → only then `loading.tsx` / streaming can appear.
- The gap happens *before* any destination UI can render.
- Therefore: `loading.tsx` and streaming can’t cover request-level delays.

## Assets / demo notes
- Include a simple timeline diagram:
  - Request initiated
  - `proxy.ts` (middleware stage) delays
  - Next starts rendering destination response
  - `loading.tsx` / streaming begins

## Repo references (cite these)
- `proxy.ts`
- `app/api/config/route.ts`
- `lib/config.ts`

## Draft
[[ASSET: diagram | Timeline: request → proxy.ts → routing/rendering → loading.tsx/streaming]]

(Write the chapter prose here.)


