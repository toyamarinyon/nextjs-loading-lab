# 4-2) Streaming pattern

## Purpose
- Show the “best case” of streaming and its limits under request-time delay.

## Bridge
- Previous: loading.tsx case.
- Next: introduce overlay to fill the gap *before* Next can render.

## Key points (must hit)
- Proxy OFF: shell can appear quickly; parts stream in progressively.
- Proxy ON: streaming still can’t start until the response begins → the No UI gap still exists.
- Streaming improves “after start”, not “before start”.

## Assets / demo notes
- Capture two clips:
  - Proxy OFF (show streaming effect)
  - Proxy ON (show the unchanged gap)

## Repo references (cite these)
- `app/streaming/detail/page.tsx`
- `proxy.ts`

## Draft
[[ASSET: video | Streaming mode, Proxy OFF: shell first → sections stream in]]

[[ASSET: video | Streaming mode, Proxy ON: click/submit → No UI gap → shell → stream]]

Streaming is the “best case” version of route rendering: as soon as the destination starts rendering, Next.js can send a shell immediately and then progressively reveal the slower parts (via React Suspense).

In our demo app, **Streaming mode** is the `/streaming` route. The Detail page can start showing the “destination” UI quickly (layout, headings, placeholders), while the Wikipedia summary arrives a moment later.

### Proxy OFF: streaming feels great (after start)
Turn **Proxy OFF**, then submit a keyword in Streaming mode.

**What to observe in the clip (Proxy OFF):**
- **Immediate shell**: the destination page appears quickly (you can tell navigation happened).
- **Progressive reveal**: the “Wikipedia summary” area starts as a skeleton/placeholder.
- **Content streams in**: the real summary replaces the placeholder as soon as the fetch resolves.

This is what streaming is good at: it reduces the “blank time” *after* the destination has begun rendering by letting the UI appear in layers.

### Proxy ON: streaming still can’t cover the No UI gap (before start)
Now turn **Proxy ON** and add a noticeable delay (e.g. a few seconds), then do the same submit.

**What to observe in the clip (Proxy ON):**
- **Dead air first**: after clicking/submit, you remain on the current screen with no destination UI yet.
- **Then the shell**: once the delayed request finally reaches Next.js routing/rendering, the destination shell appears.
- **Then streaming**: the Wikipedia content still streams in progressively *after* the shell shows up.

The key contrast is timing: **streaming improves “after start”, but it can’t rescue “before start.”** When `proxy.ts` is delaying the request, Next.js hasn’t begun rendering the destination response yet—so there is nothing to stream, and the **No UI gap** remains unchanged.


