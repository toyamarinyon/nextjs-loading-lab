# 4-1) Loading pattern

## Purpose
- Demonstrate that `loading.tsx` is *route-render-time* feedback, not request-time feedback.

## Bridge
- Previous: demo setup.
- Next: streaming improves progressive rendering but still can’t start before proxy delay.

## Key points (must hit)
- Proxy OFF: navigation feels great; `loading.tsx` shows normally as needed.
- Proxy ON: there is still a “No UI gap” before `loading.tsx` can show.
- Explain what the reader should observe (before/after).

## Assets / demo notes
- Capture two short clips or side-by-side:
  - Proxy OFF
  - Proxy ON (call out the gap)

## Repo references (cite these)
- `app/loading/detail/loading.tsx`
- `app/loading/detail/page.tsx`
- `proxy.ts`

## Draft
[[ASSET: video | Loading mode, Proxy OFF: click/submit → loading.tsx appears (if any) → content]]

What you should notice: after you click **Search**, the UI responds immediately. If the destination needs time to render (network/data/SSR work), Next.js can render the route’s `loading.tsx` as a temporary UI while the server finishes the real page.

[[ASSET: video | Loading mode, Proxy ON: click/submit → No UI gap → loading.tsx → content]]

What you should notice: there’s a short moment after you click **Search** where *nothing changes yet*—no spinner, no route `loading.tsx`, no overlay. Only after that “dead air” does the `loading.tsx` UI appear, and then the final content.

This chapter is about one very specific promise that `loading.tsx` makes—and the one it can’t.

- **What `loading.tsx` is good at**: giving you a route-level fallback *after* navigation has started and Next.js has begun rendering the destination route.
- **What `loading.tsx` cannot do**: show anything *before* Next.js can even start rendering.

### Proxy OFF: `loading.tsx` feels instant (because the request isn’t blocked)

In Loading mode, the detail route has a `loading.tsx` at `app/loading/detail/loading.tsx`. Next will use it as the route’s fallback UI while the server prepares the actual page in `app/loading/detail/page.tsx`.

When Proxy is OFF, the click-to-navigation pipeline is “normal”: the browser sends the request, Next.js receives it quickly, and it can start rendering the destination route. That’s the key: **once Next has started rendering**, it can choose to show `loading.tsx` while the real page work continues.

In other words, Proxy OFF doesn’t “prove” that `loading.tsx` covers all waiting—it just shows the happy path where the waiting happens *inside* Next’s render window.

### Proxy ON: the “No UI gap” happens *before* `loading.tsx` is even eligible

Now enable Proxy and set a noticeable delay. The proxy runs at the edge/middleware stage (`proxy.ts`) *before* your request reaches the route rendering logic.

That’s why the second clip looks like this:

1) **Click Search**
2) **No UI gap** (nothing new can render yet)
3) **Then** `loading.tsx` appears
4) **Then** content appears

The important observation is step (2): **the gap occurs before Next.js can render anything for the destination route**, including `loading.tsx`.

If you look at the UI copy in `app/loading/detail/loading.tsx`, it’s basically telling you the same thing:

- “You should see this while navigating… unless proxy/middleware blocks the request before Next.js can render `loading.tsx`.”

That sentence is the whole point of this demo. Route-level loading UI is render-time feedback. It can’t be request-time feedback when the request is delayed *before* rendering can begin.

### Takeaway

`loading.tsx` improves the experience **after** navigation has started. The “No UI gap” we care about in this post happens **before** navigation can meaningfully start, so `loading.tsx` can’t cover it.


