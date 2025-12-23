# 5) The core implementation idea: “Experience Proxy”

## Purpose
- Turn a “clever overlay” into a reusable design pattern with clear constraints.

## Bridge
- Previous: overlay works; now explain *why it feels good*.
- Next: placement/control: where overlay must live and how it stays mounted.

## Key points (must hit)
- Definition: the overlay is a proxy of the *final experience*, not just a loader.
- Design rule: early UI should closely match the final layout/content to feel seamless.
- Be honest: don’t “lie”—show a believable shell and true progress.

## Assets / demo notes
- Optional: before/after frame to highlight “matching layout”.

## Repo references (optional)
- `components/overlay.tsx`
- `components/detail-view.tsx`

## Draft
[[ASSET: screenshot | Optional: overlay shell vs real detail layout (show they match)]]

(Write the chapter prose here.)


