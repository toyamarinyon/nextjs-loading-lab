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

You clicked. The UI didn’t change. No spinner, no skeleton, no “loading…”—just a beat of dead air that makes you wonder if the click even registered.

Then, suddenly, the destination appears and everything looks fine… except that *moment* already did the damage. That tiny pause—when the app can’t show *anything* yet—is what I’ll call the **No UI gap**.

In this post, we’ll reproduce that feeling on purpose, keep it visible long enough to study it, and then fix it with a practical pattern that stays responsive even when the network doesn’t. Next up: we’ll sketch the timeline at a high level, compare three modes (Loading, Streaming, Overlay), and then zoom in on the Overlay pattern that closes the gap.

[[ASSET: screenshot | Optional: “3 modes” teaser (Loading / Streaming / Overlay)]]


