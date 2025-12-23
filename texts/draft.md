# Why Next.js `loading.tsx` Is Not Showing with middleware / `proxy.ts` delay (App Router) — and a Better UX Pattern

## 0) Hook: the “instant” Playground experience

[[ASSET: video | Proxy delay ON: click → dead air → destination (the “No UI gap”)]]

You clicked. The UI didn’t change. No spinner, no skeleton, no “loading…”—just a beat of dead air that makes you wonder if the click even registered.

Then, suddenly, the destination appears and everything looks fine… except that *moment* already did the damage. That tiny pause—when the app can’t show *anything* yet—is what I’ll call the **No UI gap**.

This post is a practical lab to make that gap visible on demand, explain exactly where it comes from in the App Router timeline, and then fix it with a UX pattern that stays responsive even when navigation can’t start yet.

We’ll use the same tiny app implemented three ways:

- **`loading.tsx`**: route-level render-time loading UI
- **Streaming**: Suspense/streaming once the response starts
- **Overlay**: immediate client UI that “proxies” the destination experience

The twist is that we’ll add deterministic request-time delay via `proxy.ts` so the difference is impossible to miss.

Next: a quick aside on why “just add a spinner” doesn’t actually solve the entrance UX problem.

---

## 1) Why a spinner isn’t good enough here (brief aside)

If your “entrance” screen is just a button and a form, the easiest feedback is a generic spinner: the button flips to “Loading…”, the page looks busy, and you wait.

That’s fine for **“this button is busy.”**

But it’s a surprisingly poor fit for **“the next screen has started.”**

Those are different promises:

- **Button is busy**: “Your click registered. Stay here. Something is happening somewhere.”
- **Next screen has started**: “We’re moving. You’re on your way to the destination, even if the content isn’t ready yet.”

Most “real” flows are destination-shaped, not button-shaped:

- **Search**: after you hit Enter, you expect to see results UI immediately—filters, result list scaffolding, maybe “Searching for ‘X’…”. A spinner on the search box feels like you’re stuck at the doorway.
- **Generation** (text/image/code): you want to land on the “output” surface right away: the prompt at the top, an empty output panel, and truthful status updates. A spinner says nothing about *what* is being built.
- **Checkout-like flows**: users need reassurance that the system has transitioned states, not just that a button is disabled.

So the UX bar we’re aiming for is not “animate while waiting.” It’s **instant, destination-like structure** that confirms *where you’re going* and *what’s happening next*.

Next.js often delivers exactly that—until you hit one sharp edge.

---

## 2) Next.js is great at smooth transitions—until it isn’t

If you’ve used the App Router for a bit, you’ve probably felt how *good* it can be at transitions. You click a link, the URL changes, and you immediately get some kind of feedback instead of staring at a frozen screen.

That’s not magic—it’s two concrete tools that run at **render time**:

### `loading.tsx`: route render-time loading UI

In App Router, you can add a `loading.tsx` file next to a route segment. When navigation enters that segment *and Next.js starts rendering the destination*, Next can show this component as the segment’s “loading state” while the real UI is still being prepared.

The important part is *when it starts*:

- **Start point**: `loading.tsx` can only appear once Next.js has begun rendering the destination route segment.
- **What it’s great at**: covering “the render is happening, data is being fetched, components are being prepared” time with intentional UI.

### Streaming: progressive rendering once the response starts

Streaming (typically via React Suspense boundaries) lets the server send HTML progressively: the parts that are ready render first, and the slower parts fill in later.

Again, the key part is the start condition:

- **Start point**: streaming only begins after the server has started producing the destination response (once it’s actually rendering and can send bytes).
- **What it’s great at**: letting users see “something real” sooner—layout, headings, stable chrome—while slower sections continue to load.

### One boundary to remember

Both tools share the same boundary:

**They only help after rendering starts.**

If the destination hasn’t started rendering yet, there’s nothing to show: no route segment to render `loading.tsx`, and no response to stream.

In the next section, we’ll hit a case where that boundary matters more than you’d expect.

---

## 3) The surprise: `loading.tsx` and streaming don’t start under middleware / `proxy.ts` delay

[[ASSET: diagram | Timeline: request → proxy.ts → routing/rendering → loading.tsx/streaming (“before start” vs “after start”)]]

This is the “aha” moment of the whole lab: the empty time you feel isn’t because Next.js forgot to show your `loading.tsx`. It’s because the delay is happening **before Next.js is even allowed to start rendering the destination route**.

Here’s what the timeline means in plain language:

- **You initiate navigation** (click a link, `router.push`, etc.). The client sends a request for the next route.
- **`proxy.ts` runs first.** This is request-time code. It can delay the request *before* it reaches routing and rendering.
  - In this repo, that’s the artificial “proxy delay” you toggle via cookies/config.
- **Only after the delay finishes** does Next.js proceed with **routing and rendering** the destination response.
- **Only after rendering starts** can App Router features like:
  - `loading.tsx` (route-level loading UI), and
  - streaming / Suspense boundaries
  actually appear.

Put differently: `loading.tsx` and streaming are **render-time** tools. They can fill gaps *after* the server has begun producing a response. But the No UI gap lives earlier—during request-time, while `proxy.ts` is still holding the request.

So this is an **ordering problem** (request-time vs render-time), not “Next is broken.”

Now let’s make it tangible in minutes.

---

## 4) Demo app: Wikipedia Summary Viewer (same UI, three implementations)

[[ASSET: screenshot | Settings panel: Proxy enabled + delay ms (e.g., 2000ms)]]

This repo is intentionally small: it’s the **same app** (same screens, same copy, same components), implemented three different ways.

- **Flow**: Entrance → Detail (a Wikipedia summary viewer)
- **Modes**: Overlay / `loading.tsx` / Streaming
- **Magnifier**: a Proxy (“middleware”) delay that happens *before Next.js can render anything*

That last piece matters: if the request is held up before Next.js starts rendering the destination response, then route-level tools like `loading.tsx` and streaming can’t show yet. The Proxy delay turns that “invisible” wait into something you can reliably feel and compare.

### Setup (one controlled condition)

1. Start the app:
   - `npm install`
   - `npm run dev`
   - Open `http://localhost:3000`
2. In the left panel, open **Proxy (middleware)** settings:
   - Turn on **Enable proxy**
   - Set **Proxy delay** to a fixed number (try **2000ms**)
   - Click **Save**
3. Pick one test input and keep it the same across all modes (keyword + language).

### Run the same journey in all three modes

The only thing you should change between runs is the **mode**. Keep Proxy enabled and keep the same delay + keyword.

[[ASSET: video | 3-way comparison under Proxy ON: Overlay vs loading.tsx vs Streaming (same input)]]

As you watch, keep these two questions in your head:

1. **Is there a No UI gap?** From the moment you click **Open summary**, do you get any immediate feedback, or do you wait with a “blank” UI?
2. **What happens after the response starts?** Once Next.js can start rendering, do you see a route fallback (`loading.tsx`), a streaming shell, or a handoff from overlay to real UI?

If you want a baseline for “normal navigation,” do an optional control run with Proxy OFF. The rest of the post focuses on the Proxy ON case, because it makes the timeline boundary undeniable.

---

## 4-1) Loading pattern

In Loading mode, the detail route has a `loading.tsx` at `app/loading/detail/loading.tsx`. Next will use it as the route’s fallback UI while the server prepares the actual page in `app/loading/detail/page.tsx`.

Under Proxy ON, the key observation is ordering:

1. **Click Open summary**
2. **No UI gap** (request is delayed upstream)
3. **Then** `loading.tsx` can finally appear (render has begun)
4. **Then** the final content appears

So `loading.tsx` is excellent at improving the experience **after** navigation has started and Next.js has begun rendering—but it cannot render anything **before** that point.

---

## 4-2) Streaming pattern

Streaming is the “best case” version of route rendering: as soon as the destination starts rendering, Next.js can send a shell immediately and then progressively reveal the slower parts (via React Suspense).

In this repo’s Streaming mode (`/streaming`), you should see:

- **After start**: shell first, then Wikipedia content streams in

But under Proxy ON, you’ll still see:

- **Before start**: the same No UI gap (nothing to stream yet)

Streaming improves “after start.” It can’t rescue “before start.”

---

## 4-3) Overlay pattern

With Proxy ON, overlay mode shows destination-like UI **immediately**—before Next.js can render the destination.

The experience becomes continuous:

- **Entrance → Detail-shaped shell (immediate)**: you land on a believable destination frame instantly (header/subhead/sections/skeletons).
- **Shell → real Detail (handoff)**: when navigation completes, the overlay disappears and the real Detail page takes over—without changing the “shape” of what you’re looking at.

One sentence to remember the difference:

**Loading and Streaming improve what happens after render begins; Overlay improves what happens before render can begin.**

Now that we’ve seen it work, we can name the pattern and make it reusable.

---

## 5) The core implementation idea: “Experience Proxy”

When the No UI gap happens, the problem isn’t “we need a loader.”

The real problem is: **the destination hasn’t started yet**—so the user can’t tell whether their click worked, whether the app is moving, or what they’re waiting for.

That’s why the overlay works: it doesn’t try to entertain the wait. It gives you **a believable start of the destination** immediately, while the network and routing are still catching up.

### Definition

An **Experience Proxy** is UI that appears immediately and acts as **a proxy of the final experience**.

Not a generic loading indicator. Not a “please wait” screen.

It’s a stand-in for the destination view you’re navigating to: same frame, same structure, same mental model—just with unknown parts represented honestly until real data arrives.

### Design rules (constraints that keep the proxy honest)

- **Proxy the destination, not the wait**: the first frame should read as “I’m on the next screen now,” not “something is happening somewhere.”
- **Match layout and content shape closely**: seamlessness comes from continuity; reserve space; avoid big layout jumps.
- **Show what’s known; represent the unknown**: show real context you already know (like the user’s query); render unknown data as placeholders/skeletons.
- **Be honest (no “lie UI”)**: don’t show fake progress or fake results; use truthful copy like “Waiting for response…” when that’s all you know.
- **Make the transition boring**: the best proxy disappears without being noticed.

Next, let’s make it implementable: where the overlay must live, and how you control it without flicker.

---

## 6) Where overlay must live: layout-level + store-driven control

[[ASSET: diagram | Component tree: layout.tsx persists; pages trigger store; overlay renders in layout]]

If you want the overlay to actually cover the No UI gap, two things must be true at the same time:

- The overlay component must **stay mounted** while navigation is in-flight.
- Something on the current page must still be able to **turn it on immediately** (before the next route starts rendering).

In this repo, those map cleanly to two responsibilities:

- **Placement** (where the overlay lives): `app/layout.tsx`
- **Control** (who decides when it shows): a client-side store (here: React Context) + page-level triggers

### Placement: don’t put the overlay in `page.tsx`

It’s tempting to render `<Overlay />` inside the page you’re leaving, because that page is where the user clicks “Open summary.”

But pages are replaced during navigation. If the overlay is mounted inside `page.tsx`, it can be torn down exactly when you need it most—leaving you back in the No UI gap.

Instead, mount the overlay in a layout that persists across navigations within the segment. In this repo:

- `app/layout.tsx` wraps the app with an `OverlayProvider`
- `app/layout.tsx` renders `OverlayRoot` *next to* `{children}`

So the overlay layer can remain visible uninterrupted while the router is working.

### Control: pages trigger; layout renders

With placement handled, you still need “the thing with the click handler” to show the overlay immediately.

That’s where store-driven control comes in:

- `components/overlay.tsx` defines `OverlayProvider` + `useOverlay()` and the visibility state/actions.
- The Entrance view triggers `show(...)` (then navigates).
- The layout-level `OverlayRoot` reads state and renders the overlay.

### Completion: reset on the destination

Because the overlay lives in a persistent layout, it won’t disappear automatically. The destination must explicitly dismiss it.

This repo handles that with a small “reset” component in the destination route (e.g., calling `hide()` on mount). The rule stays simple:

- show on navigation start (source page)
- hide on navigation completion (destination page)

Now that it’s implementable, we need guardrails so it doesn’t become a sticky, lying, or fragile UI state.

---

## 7) When to use this pattern (and pitfalls)

[[ASSET: box | Decision checklist (“Use overlay when… / Don’t when…” + pitfalls)]]

This pattern is intentionally narrow: it’s a feedback mechanism for the No UI gap (the time before Next.js can render the destination and show `loading.tsx` / streaming). Use it where that gap would otherwise break user trust, and avoid it where it would create new confusion or correctness risks.

### When it’s a great fit (the “entrance” test)

- A single, high-intent “Start” action: Generate, Create, Checkout, Pay, Publish.
- Users expect immediate acknowledgment even if navigation might be blocked before rendering begins.
- The destination can show a believable shell instantly (frame + user input + honest placeholders).
- The action is idempotent (or can be made idempotent).

### When you should not use it

- Low-intent navigation (browsing lots of links).
- Side-effectful actions you can’t safely repeat (unless you have strong idempotency controls).
- When you can’t define a crisp dismiss condition.

### Pitfalls you must design for

- **Failure + recovery**: retry, cancel/back, and preserve input.
- **Double-submit**: users click twice when things feel stuck; disable triggers and consider attempt ids/idempotency keys.
- **Dismiss conditions**: make success/failure/cancel explicit; add a fallback timeout; don’t rely on “it will unmount.”
- **Honesty**: no fake progress; show evidence (query/params) and truthful status.

---

## 8) Takeaway

If you remember one thing from this lab, make it this:

**Next.js can only improve the parts of navigation that happen after the destination render has begun.**

That’s why some “loading bugs” don’t respond to `loading.tsx`, Suspense, or streaming no matter how carefully you wire them up.

- **Next.js improves “after start.”** Once the framework has started rendering the next route, it has plenty of tools to keep the UI alive: route-level `loading.tsx`, streaming with Suspense, progressively revealing data.
- **`proxy.ts` can block “before start.”** Middleware-style work runs before Next.js can render anything for the destination route.
- **Experience Proxy fills the gap.** When you can’t rely on “after start” tools, show the destination first: render the shape of the destination immediately (honestly), then let the real navigation catch up.

Decision rule:

- If your slow step happens **before** the destination can render, you need an **Experience Proxy**.
- If it happens **after** rendering begins, use **`loading.tsx` and streaming**.


