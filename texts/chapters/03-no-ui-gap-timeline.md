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

This is the “aha” moment of the whole lab: the empty time you feel isn’t because Next.js forgot to show your `loading.tsx`. It’s because the delay is happening **before Next.js is even allowed to start rendering the destination route**.

Here’s what the diagram is showing in plain language:

- **You initiate navigation** (click a link, `router.push`, etc.). The browser/client sends a request for the next route.
- **`proxy.ts` runs first**. This is request-time code. It can delay the request *before* it reaches routing and rendering.
  - In this repo, that’s the artificial “proxy delay” you toggle via cookies/config.
- **Only after the delay finishes** does Next.js proceed with **routing and rendering** the destination response.
- **Only after rendering starts** can App Router features like:
  - `loading.tsx` (route-level loading UI), and
  - streaming / Suspense boundaries
  actually appear.

Put differently: `loading.tsx` and streaming are **render-time** tools. They can fill gaps *after* the server has begun producing a response (HTML/flight chunks). But the “No UI gap” we’re debugging lives earlier—during request-time, while `proxy.ts` is still holding the request.

That’s why, under `proxy.ts` delay, neither `loading.tsx` nor streaming can “cover” the blank period:

- **No response has started yet** → there’s nothing to stream.
- **No route has started rendering yet** → there’s no opportunity for `loading.tsx` to render.

So this is an **ordering problem** (request-time vs render-time), not “Next is broken”. The next chapters will use the three modes (Loading / Streaming / Overlay) to make this difference obvious—and then show how an overlay can fill the gap because it’s client-side UI that can appear immediately.


