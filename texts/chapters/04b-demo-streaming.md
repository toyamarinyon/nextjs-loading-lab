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

(Write the chapter prose here.)


