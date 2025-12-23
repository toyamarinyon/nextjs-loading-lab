# Chapters

This directory contains the chapter-by-chapter draft files for the blog post defined in `texts/outline.md`.

## How to write
- Start at `00-hook.md` and proceed in order.
- Each chapter begins with:
  - **Purpose** (why this chapter exists)
  - **Bridge** (how it connects to previous/next)
  - **Key points** (what must be said)
  - **Assets / Demo notes** (what to capture/show)
  - **Repo references** (paths you can cite)
- Write the actual prose under **Draft**.
- If an asset will be added later, leave an explicit placeholder at the exact insertion point:
  - Use a single line marker: `[[ASSET: <type> | <short description>]]`
  - Examples:
    - `[[ASSET: video | Proxy delay ON: click → dead air → destination]]`
    - `[[ASSET: screenshot | Settings panel: Proxy enabled + 2000ms]]`
    - `[[ASSET: diagram | Timeline: request → proxy.ts → render → loading/streaming]]`

## File order
- `00-hook.md`
- `01-why-spinner.md`
- `02-next-tools.md`
- `03-no-ui-gap-timeline.md`
- `04-demo-overview.md`
- `04a-demo-loading.md`
- `04b-demo-streaming.md`
- `04c-demo-overlay.md`
- `05-experience-proxy.md`
- `06-overlay-placement-and-control.md`
- `07-when-to-use-and-pitfalls.md`
- `08-takeaway.md`


