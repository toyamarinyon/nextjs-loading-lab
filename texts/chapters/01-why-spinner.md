# 1) Why a spinner isn’t good enough here (brief aside)

## Purpose
- Reframe the UX bar: “busy” indicators vs “destination-like” feedback.

## Bridge
- Previous: hook established the pain.
- Next: introduce what Next.js already offers (`loading.tsx` + streaming) and why they *usually* feel great.

## Key points (must hit)
- A spinner is easy but communicates “we haven’t started”.
- Entrance interactions should feel like the next screen has begun (reward/continuity).
- We want “instant destination-like UI”, not “current screen is blocked”.

## Assets / demo notes
- None required (can be a short conceptual section).

## Repo references (optional)
- None required; keep it product/UX framing.

## Draft
[[ASSET: illustration | Optional: spinner (“busy”) vs destination-like feedback (“next screen started”)]]

If your “entrance” screen is just a button and a form, the easiest feedback is a generic spinner: the button flips to “Loading…”, the page looks busy, and you wait.

That’s fine for **“this button is busy”**.

But it’s a surprisingly poor fit for **“the next screen has started.”**

Those are different promises:

- **Button is busy**: “Your click registered. Stay here. Something is happening somewhere.”
- **Next screen has started**: “We’re moving. You’re on your way to the destination, even if the content isn’t ready yet.”

Most “real” flows are destination-shaped, not button-shaped:

- **Search**: after you hit Enter, you expect to *see results UI immediately*—filters, result list scaffolding, maybe “Searching for ‘X’…”. A spinner on the search box feels like you’re stuck at the doorway.
- **Generation** (text/image/code): you want to land on the “output” surface right away: the prompt at the top, an empty output panel, and progressive status (“Starting…”, “Streaming…”, “Almost there…”). A spinner says nothing about *what* is being built.
- **Checkout-like flows** (payment, booking, verification): users need reassurance that the system has transitioned states (“Reviewing your order…”, “Confirming payment…”), not just that a button is disabled.

In other words: the best “loading” UX isn’t a universal animation—it’s **instant, destination-like structure** that confirms *where you’re going* and *what’s happening next*.

The tricky part is that modern frameworks already give us great tools for this—route `loading.tsx`, streaming with Suspense—and they often feel amazing. So why do we still sometimes get that awkward moment where you click, and… nothing seems to change?

That’s the rest of this post.


