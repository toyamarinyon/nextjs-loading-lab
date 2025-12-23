# 4-3) Overlay pattern

## Purpose
- Prove the pattern: a persistent client UI can cover the “dead air” period.

## Bridge
- Previous: streaming still starts too late under proxy delay.
- Next: name the pattern (“Experience Proxy”) and define the design rules.

## Key points (must hit)
- With Proxy ON, overlay mode shows destination-like UI immediately.
- The overlay fills the No UI gap *before* Next.js can render the destination.
- The perceived transition becomes continuous: Entrance → (overlay “detail shell”) → real Detail.

## Assets / demo notes
- Capture a single clip with Proxy ON; call out:
  - immediate overlay appearance
  - seamless handoff to real content

## Repo references (cite these)
- `app/overlay/detail/page.tsx`
- `components/overlay.tsx`
- `proxy.ts`

## Draft
[[ASSET: video | Overlay mode, Proxy ON: click/submit → immediate overlay shell → seamless handoff to real detail]]

(Write the chapter prose here.)


