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

[[ASSET: video | Loading mode, Proxy ON: click/submit → No UI gap → loading.tsx → content]]

(Write the chapter prose here.)


