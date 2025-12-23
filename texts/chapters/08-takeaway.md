# 8) Takeaway

## Purpose
- Condense the mental model and make the takeaway sticky.

## Bridge
- Previous: pitfalls/when-to-use.
- Next: none (closing).

## Key points (must hit)
- Next.js improves “after start” transitions (`loading.tsx`, streaming).
- Middleware / `proxy.ts` can block “before start”.
- The Experience Proxy pattern fills that gap: “show the destination first”.

## Assets / demo notes
- Optional closing diagram: “before start” vs “after start”.

## Repo references (optional)
- `proxy.ts`
- `components/overlay.tsx`

## Draft
[[ASSET: diagram | Optional: “before start” vs “after start” summary diagram]]

If you remember one thing from this lab, make it this: **Next.js can only improve the parts of navigation that happen after the destination render has begun.** That sounds obvious, but it’s exactly why some “loading bugs” don’t respond to `loading.tsx`, Suspense, or streaming no matter how carefully you wire them up.

Here’s the mental model to keep in your head:

- **Next.js improves “after start.”** Once the framework has started rendering the next route, it has plenty of tools to keep the UI alive: route-level `loading.tsx`, streaming with Suspense, and progressively revealing data. That’s the territory where App Router shines.
- **`proxy.ts` can block “before start.”** Middleware-style work (and anything that behaves like it) runs before Next.js can even begin rendering the destination response. In this repo, `proxy.ts` is an explicit demo of that: the request can be delayed *upstream* of your route tree, which means there is nothing new for the browser to show yet—no `loading.tsx`, no streamed shell—because rendering hasn’t started.
- **Experience Proxy fills the gap.** When you can’t rely on “after start” tools, you need a UI that doesn’t depend on the destination response existing yet. The Experience Proxy pattern does that by **showing the destination first**: render the *shape* of the destination immediately (header, layout, skeletons, last-known content, whatever is honest), then let the real navigation catch up when it’s ready.

Notice what this framing does: it stops you from treating every pause as “missing a spinner.” A pause is often a **timeline problem**:

- If the pause is *after start*, Next.js can help you smooth it.
- If the pause is *before start*, Next.js can’t show anything new because nothing has started.

That’s why “just add a `loading.tsx`” sometimes feels like it should work—but doesn’t. You’re trying to render UI in a phase where the framework hasn’t been given the chance to render at all.

So the practical takeaway isn’t “always use an overlay.” It’s: **be explicit about which phase you’re optimizing.**

- For “after start” delays (slow data in the route, slow component boundaries), lean on **`loading.tsx` and streaming**. They’re simple, native, and they keep the app honest about what’s actually happening.
- For “before start” delays (middleware, edge gates, auth handshakes, geo/tenant routing, deliberate request shaping like this repo’s `proxy.ts`), use an **Experience Proxy overlay** so the user sees progress immediately instead of staring at a frozen screen.

Sticky contrast to keep: **Next.js makes navigation feel fast once it’s running. `proxy.ts` can keep navigation from running at all. Experience Proxy is what the user sees while the app is waiting to start.**

Simple decision rule: **If your slow step happens *before* the destination can render, you need an Experience Proxy. If it happens *after* rendering begins, use `loading.tsx`/streaming.**


