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

When the “No UI gap” happens, the problem isn’t “we need *a loader*”.

The real problem is: **the destination hasn’t started yet**—so the user can’t tell whether their click worked, whether the app is moving, or what they’re waiting for.

That’s why the overlay in this repo works: it doesn’t try to entertain the wait. It gives you **a believable start of the destination** immediately, while the network and routing are still catching up.

### Definition: the “Experience Proxy”
An **Experience Proxy** is UI that appears immediately and acts as **a proxy of the final experience**.

Not a generic loading indicator. Not a “please wait” screen.

It’s a *stand-in* for the destination view you’re navigating to: same frame, same structure, same mental model—just with unknown parts represented honestly until real data arrives.

In this repo, the overlay does two small but important “proxy” things:

- **It keeps the destination frame** (same “Detail” shell and subhead with your query).
- **It previews the destination’s core section** (a “Wikipedia” section, but shown as a skeleton while the request is still in flight).

That’s enough to kill the dead air. But to turn this from a one-off trick into a reusable pattern, we need rules.

### Design rules (constraints that keep the proxy honest)
Treat these like a checklist. If you break them, you’ll get a loader that feels disconnected—or worse, you’ll ship “lie UI”.

- **Proxy the destination, not the wait**: the first frame should read as “I’m on the next screen now,” not “something is happening somewhere.”
  - Keep destination labels and structure (page title, stage name, key sections).
  - Show real context you already know (e.g. the entered query).

- **Match layout and content shape closely**: seamlessness comes from *continuity*.
  - Use the same layout grid, spacing, and section ordering as the real screen.
  - Reserve space for major elements so the swap to real content doesn’t jump.
  - Prefer reusing the same components with “empty / skeleton” states instead of building a separate “loading UI” view.

- **Show what’s known; represent the unknown**: proxies work because they’re precise about uncertainty.
  - Known: user input, mode, selected options, destination headings.
  - Unknown: network-fetched data, computed summaries, personalized content.
  - Unknown should look like **placeholders**, not incorrect data.

- **Be honest (no “lie UI”)**: do not claim progress or results you can’t back up.
  - Don’t show fake results (“Top hit: …”) unless it’s actually computed.
  - Don’t show “90% done” unless you have a real measurement pipeline.
  - Avoid copy that implies certainty (“Almost there…”) when the system has no such signal.
  - If you must show a progress indicator, make it truthful: “Request started…”, “Waiting for response…”, “Rendering…”.

- **Make the transition boring**: the best proxy disappears without being noticed.
  - Avoid drastic visual changes between proxy and final.
  - Keep text baselines and block heights stable to reduce layout shift.

### What an Experience Proxy is *not*
- A spinner that blocks the current screen and says “loading…”.
- A decorative skeleton that doesn’t resemble the destination.
- A “fake” success screen meant to keep users calm while the system catches up.

If you build the proxy as a faithful first frame of the destination—and keep it honest about what it doesn’t know—you get something better than a loader: you get **continuity**. The app feels responsive even when the network isn’t.


