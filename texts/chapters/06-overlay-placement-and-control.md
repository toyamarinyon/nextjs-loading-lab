# 6) Where overlay must live: layout-level + store-driven control

## Purpose
- Give actionable implementation guidance: avoid unmount/flicker and centralize control.

## Bridge
- Previous: pattern definition (“Experience Proxy”).
- Next: caveats—when to use it, and pitfalls you must handle.

## Key points (must hit)
- If overlay lives in `page.tsx`, it may unmount on navigation and defeat the purpose.
- Put overlay in `layout.tsx` so it persists across navigations within the segment.
- Control visibility/content via a client-side store:
  - page triggers → store updates → layout overlay renders.

## Assets / demo notes
- Consider including a simple component tree diagram:
  - `layout.tsx` renders `<Overlay />` + slot children
  - pages only trigger store updates

## Repo references (cite these)
- `app/layout.tsx`
- `components/overlay.tsx`
- `components/mode.ts` (if referenced in explanation)

## Draft
[[ASSET: diagram | Component tree: layout.tsx persists; pages trigger store; overlay renders in layout]]

(Write the chapter prose here.)


