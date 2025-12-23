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

Turn **Proxy ON** and add a request delay. Now do the same entrance action: type a keyword, hit Enter, and navigate to Detail.

This time, there’s no “did my click register?” moment.

Instead, the destination shows up *immediately*—a **Detail-shaped** surface with the same header and the same “Your query → …” subhead. You can see the Wikipedia section right away too, even if it’s only a skeleton. The app is telling you, instantly: *you’re on the Detail page now; we’re fetching the result.*

That’s the whole trick: overlay mode converts the dead air into **continuity**.

You still have the same underlying reality (Proxy is stalling the request before Next.js can render anything). But your experience is now:

- **Entrance → Detail shell (immediate)**: you land on a destination-like layout instantly.
- **Detail shell → real Detail (handoff)**: when the navigation finally completes, the overlay disappears and the real Detail page takes over—without changing the “shape” of what you’re looking at.

What visibly changed vs the other modes under Proxy delay:

- **No blank pause**: Loading/Streaming show the No UI gap first; Overlay replaces it with an immediate screen.
- **Destination-first feedback**: instead of “this button is busy,” you get “this page has started,” with the query and the result area already framed.
- **Seamless swap**: you don’t *arrive* late; you arrive instantly, and the content simply upgrades from skeleton → real data.

If you want a single sentence to remember the difference: **Loading and Streaming improve what happens *after render begins*; Overlay improves what happens *before render can begin*.**


