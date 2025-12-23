# 4) Demo app: Wikipedia Summary Viewer (same UI, three implementations)

## Purpose
- Give a reproducible playground: same UI, different navigation/render strategies.

## Bridge
- Previous: we know the timeline; now we validate it with a demo.
- Next: run the same journey in 3 modes and observe what changes.

## Key points (must hit)
- Same app flow: Entrance → Detail.
- Same UI components, three modes: Loading / Streaming / Overlay.
- Proxy delay toggle is the “magnifier” to make the No UI gap obvious.

## Try-it steps (draft checklist)
- Run the app locally.
- Open Settings panel.
- Enable Proxy and set delay (e.g., 1500–3000ms).
- Try each mode and observe.

## Repo references (cite these)
- Routes: `app/loading/*`, `app/streaming/*`, `app/overlay/*`
- Shared UI: `components/entrance-view.tsx`, `components/detail-view.tsx`
- Settings: `components/settings-panel.tsx`
- Proxy/config: `proxy.ts`, `app/api/config/route.ts`, `lib/config.ts`

## Draft
[[ASSET: screenshot | Settings panel: Proxy enabled + delay ms (e.g., 2000ms)]]

[[ASSET: screenshot | Optional: top page / mode navigation showing the three modes side-by-side]]

This repo is intentionally small: it’s the **same app** (same screens, same copy, same components), implemented three different ways.

- **Flow**: Entrance → Detail (a Wikipedia summary viewer)
- **Modes**: Overlay / `loading.tsx` / Streaming
- **Magnifier**: a Proxy (“middleware”) delay that happens *before Next.js can render anything*

That last piece matters: if the request is held up *before* Next.js starts rendering the destination route, then route-level tools like `loading.tsx` and streaming can’t show yet. The Proxy delay turns that “invisible” wait into something you can reliably feel and compare.

### Setup (one controlled condition)

1. Start the app:

   - `npm install`
   - `npm run dev`
   - Open `http://localhost:3000`

2. In the left panel, open **Proxy (middleware)** settings:

   - Turn on **Enable proxy**
   - Set **Proxy delay** to a fixed number (try **2000ms**)
   - Click **Save**

   You should see the header badge change to `enabled (2000ms)`.

3. Pick one test input and keep it the same across all modes:

   - Keyword (e.g. “Toyama”)
   - Wikipedia language (English / Japanese)

### Run the same journey in all three modes

The only thing you should change between runs is the **mode**. Keep Proxy enabled and keep the same delay + keyword.

#### 1) Overlay mode (`/overlay`)

- Go to **Overlay** (sidebar)
- On Entrance, enter your keyword and click **Open summary**

**What you should see**

- **Immediately on click**: an overlay “detail-like” shell appears (this is intentional client UI that doesn’t wait for navigation)
- **After the response starts**: the real Detail page takes over and the overlay disappears (handoff)

#### 2) `loading.tsx` mode (`/loading`)

- Go to **loading.tsx** (sidebar)
- Repeat the same Entrance → **Open summary**

**What you should see**

- **Before the response starts**: a moment of “dead air” (the No UI gap) can happen with Proxy enabled
- **After the response starts**: the route’s `loading.tsx` UI can finally render, then the Detail content appears

#### 3) Streaming mode (`/streaming`)

- Go to **Streaming** (sidebar)
- Repeat the same Entrance → **Open summary**

**What you should see**

- **Before the response starts**: the same No UI gap can still happen (streaming can’t begin until the response begins)
- **After the response starts**: the page shell shows up and parts of the Detail stream in progressively

### What to observe (two questions)

Keep these two questions in your head during every run:

1. **Is there a No UI gap?**  
   From the moment you click **Open summary**, do you get *any* immediate feedback, or do you wait with a “blank” UI?

2. **What happens *after* the response starts?**  
   Once Next.js is able to start rendering:
   - `loading.tsx` can show its route-level loading UI
   - Streaming can start showing the shell and then fill in sections
   - Overlay doesn’t “start” here—it already started—so you’re watching the **handoff** to real server-rendered UI

### Optional control run: Proxy OFF

If you want a baseline for “normal navigation”:

- Turn off **Enable proxy** → **Save**
- Repeat the same runs

You should feel that the “dead air” largely disappears (now you’re just seeing real network variability from Wikipedia, not a deterministic request-time block).

In the next three chapters, we’ll walk each mode one by one and call out the key moment: **what can (and cannot) render before the response begins**.


