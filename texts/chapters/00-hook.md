# 0) Hook: the “instant” Playground experience

## Purpose
- Create desire + curiosity: “Why does my *smooth* Next.js transition sometimes show nothing?”
- Set expectations: we’ll reproduce the “No UI gap”, explain the timeline, and provide a practical pattern (Overlay).

## Bridge
- Previous: none (opening).
- Next: explain why a generic spinner is insufficient for *entrance* UX.

## Key points (must hit)
- The moment that matters: first successful run should feel “instant”.
- The problem is not “slow page” but “no UI at all” before render starts.
- Promise the structure: reproduce → explain timeline → fix pattern.

## Assets / demo notes
- Place a short clip here (proxy delay ON): click → dead air → destination.
- Optional: quick “3 modes” teaser frame (Loading / Streaming / Overlay).

## Repo references (cite these)
- `proxy.ts` (request-level delay)
- `app/loading/*`, `app/streaming/*`, `app/overlay/*` (three modes)
- `components/entrance-view.tsx`, `components/detail-view.tsx` (same UI)

## Draft
[[ASSET: video | Proxy delay ON: click → dead air → destination]]

(Write the chapter prose here.)

[[ASSET: screenshot | Optional: “3 modes” teaser (Loading / Streaming / Overlay)]]


