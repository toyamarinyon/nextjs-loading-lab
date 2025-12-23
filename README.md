# Next.js Loading Lab

This is a small lab to *feel* the differences between **three loading UX strategies** in the Next.js App Router.
In particular, it demonstrates that if the **request is delayed before Next.js can render** (Proxy / “middleware”), then `loading.tsx` and streaming can be blocked from showing at all.

## What can you compare?

- **Overlay** (recommended pattern example)
  - Shows task-like UI immediately on click (client-side), then navigates.
- **`loading.tsx`**
  - Relies on route-level `loading.tsx`. If Proxy is slow, it can get stuck before `loading.tsx` renders.
- **Streaming**
  - Splits the detail page with `Suspense` to stream sections. If the request is blocked before streaming starts, nothing appears.

## Running locally

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Suggested experiment

1. In the left panel, enable **Proxy**
2. Set **Proxy delay** to **1500–3000ms**
3. In each mode (`/overlay`, `/loading`, `/streaming`), click **Entrance → Detail** and compare what shows up first (or whether you get “blank waiting”)

Key observations:

- **Overlay** can show feedback immediately without waiting for navigation to complete.
- **`loading.tsx` / streaming** can be blocked if Proxy is slow **before Next.js starts rendering**, so loading UI may not appear at all.

Tip:

- Without Proxy enabled, Detail fetches Wikipedia live. That means latency will naturally vary (network, cache, etc.)—closer to real-world app behavior.
- Enable Proxy only when you want a deterministic, reproducible “slow server before render” demo.

## How it works (high level)

- The root `proxy.ts` runs **before routes are rendered**, and adds an artificial delay (based on cookies) **for the lab detail routes**.
  - Cookies: `proxy_enabled`, `proxy_delay_ms`
  - Cookies are updated via `GET/POST /api/config` (this endpoint is excluded from Proxy delay so you can always recover)
- All 3 modes reuse the same UI components so **the UI stays identical while the strategy changes**.

## Key files

- **Routes**
  - `app/page.tsx` (home: what this app demonstrates)
  - `app/overlay/*` / `app/loading/*` / `app/streaming/*`
- **Proxy / config**
  - `proxy.ts` (Proxy entry + delay logic)
  - `app/api/config/route.ts` (read/write config cookies)
  - `lib/config.ts` (cookie reading helpers)
- **Shared UI**
  - `components/entrance-view.tsx` (shared Entrance; overlay shows UI immediately)
  - `components/detail-view.tsx` (shared Detail; streaming uses `Suspense`)
  - `components/overlay.tsx` (overlay state + rendering)
  - `components/settings-panel.tsx` (proxy config UI)

