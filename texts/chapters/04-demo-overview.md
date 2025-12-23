# 4) Demo app: Wikipedia Summary Viewer (same UI, three implementations)

## Purpose
- Give a reproducible playground: same UI, different navigation/render strategies.

## Bridge
- Previous: we know the timeline; now we validate it with a demo.
- Next: run the same journey in 3 modes and observe what changes.

## Key points (must hit)
- Same app flow: Entrance → Detail.
- Same UI components, three modes: Loading / Streaming / Overlay.
- Proxy delay toggle is the “magnifier” to make the No UI gap obvious.

## Try-it steps (draft checklist)
- Run the app locally.
- Open Settings panel.
- Enable Proxy and set delay (e.g., 1500–3000ms).
- Try each mode and observe.

## Repo references (cite these)
- Routes: `app/loading/*`, `app/streaming/*`, `app/overlay/*`
- Shared UI: `components/entrance-view.tsx`, `components/detail-view.tsx`
- Settings: `components/settings-panel.tsx`
- Proxy/config: `proxy.ts`, `app/api/config/route.ts`, `lib/config.ts`

## Draft
[[ASSET: screenshot | Settings panel: Proxy enabled + delay ms (e.g., 2000ms)]]

[[ASSET: screenshot | Optional: top page / mode navigation showing the three modes side-by-side]]

(Write the chapter prose here.)


