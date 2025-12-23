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

If you want the overlay to actually *cover the No UI gap*, two things must be true at the same time:

- The overlay component must **stay mounted** while navigation is in-flight.
- Something on the “current page” must still be able to **turn it on immediately** (before the next route starts rendering).

In this repo, those map cleanly to two responsibilities:

- **Placement** (where the overlay lives): `app/layout.tsx`
- **Control** (who decides when it shows): a client-side store (here: React Context) + page-level triggers

### Placement: don’t put the overlay in `page.tsx`
It’s tempting to render `<Overlay />` inside the page you’re leaving (e.g. in `app/overlay/page.tsx`), because that page is where the user clicks “Open summary”.

But that’s exactly why it fails under real navigation: **pages are replaced during navigation**.

When you navigate from Entrance → Detail, the current `page.tsx` is scheduled to unmount as the router transitions to the next page. If the overlay is mounted *inside* that page, it gets torn down with it. The result is the UX you’re trying to avoid:

- overlay appears for a moment (or never visibly renders)
- then it unmounts as the page unmounts
- then you’re back in the **No UI gap** until the destination begins rendering

To prevent that, you mount the overlay somewhere that **persists across navigations** within the segment: the layout.

In this repo, `app/layout.tsx` wraps the app with `OverlayProvider` and renders `<OverlayRoot />` *next to* the route content:

- layout renders `{children}` (the current page)
- layout also renders `OverlayRoot` on top of the page area

Because the layout stays mounted as you move between pages, `OverlayRoot` can keep rendering uninterrupted while the router is working.

### The component tree (in words)
This is the mental model you want to keep straight (match it to the diagram above):

- `app/layout.tsx`
  - `<OverlayProvider>` (client store/provider lives here)
    - `<main className="relative">`
      - `{children}` (the active route: Entrance page or Detail page)
      - `<OverlayRoot />` (the visual overlay layer, absolutely positioned)

Under that `{children}` slot, the route content changes:

- **Entrance route** (`app/overlay/page.tsx`)
  - renders `<EntranceView mode="overlay" />`
  - on submit, it triggers the overlay store and then navigates
- **Detail route** (`app/overlay/detail/page.tsx`)
  - renders `<OverlayReset />` (to hide the overlay once you’ve arrived)
  - renders `<DetailView ... />`

### Control: pages trigger; layout renders
With placement handled, you still need a way for “the thing with the click handler” to show the overlay **immediately**.

That’s where store-driven control comes in. In this repo the “store” is deliberately simple:

- `components/overlay.tsx` defines `OverlayProvider` + `useOverlay()`
  - state: `{ isVisible: false }` or `{ isVisible: true, query }`
  - actions: `show(query)` and `hide()`
- `components/overlay.tsx` also defines `OverlayRoot`
  - it reads `state` and decides whether to render the overlay UI

Now the responsibilities are split by intent:

- **Pages trigger**: `components/entrance-view.tsx` is where the form submit happens, so that’s where it calls `show(text)` when `mode === "overlay"`, *then* it calls `router.push(...)`.
- **Layout renders**: `OverlayRoot` lives in `app/layout.tsx`, so it can render as soon as the store flips visible—even while the next page hasn’t started rendering yet.

This is the separation of concerns you want:

- The page owns *user intent* (“user clicked; show feedback; navigate”).
- The layout owns *cross-route UI infrastructure* (an overlay that must outlive page swaps).

### A small but important completion step: resetting on the destination
If you never turn the overlay off, it’ll keep covering the destination page forever (because it’s correctly placed in a persistent layout).

This repo handles that explicitly: the destination Detail route mounts `<OverlayReset />`, which calls `hide()` in an effect as soon as the page loads on the client.

That keeps the rule simple:

- show on navigation start (triggered by the source page)
- hide on navigation completion (triggered by the destination page)

And because the layout persists across navigations, both actions operate on the same long-lived overlay state.


