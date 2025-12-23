# Chapter assignment messages (copy/paste)

This file contains copy-pastable messages to assign each chapter.  
Assumption: assets (videos/screenshots/diagrams) will be inserted later, so writers must leave explicit placeholders.

## Common rules (send with every assignment)
- Please write only under the chapter’s **Draft** section.
- Do **not** delete `[[ASSET: ...]]` lines. They mark exact insertion points for assets to be added later.
- If you need an additional asset, add a new placeholder line at the exact spot:
  - `[[ASSET: <type> | <short description>]]`
- Keep this chapter aligned with the chapter’s **Purpose / Bridge / Key points** above the Draft.

---

## For the `00-hook.md` writer
Please write the **Draft** section in `texts/chapters/00-hook.md`. Assets will be inserted later, so keep the `[[ASSET: ...]]` lines in place.

- **Goal**: Make the reader *feel* the “I clicked, but nothing happened” moment, then promise the structure of the post (reproduce → explain → fix).
- **Include**:
  - Right after the first `[[ASSET: video | ...]]`: 2–3 sentences describing what the reader just experienced
  - Mention “No UI gap” lightly (no deep dive yet)
  - A one-sentence preview of what comes next (timeline → 3 modes → Overlay pattern)
- **Don’t do here**: technical explanation (timeline details, code quotes, strong causal claims)

---

## For the `01-why-spinner.md` writer
Please write the **Draft** section in `texts/chapters/01-why-spinner.md`. Keep any `[[ASSET: ...]]` lines (it’s fine to leave them even if you don’t use them).

- **Goal**: Convince the reader that a generic spinner is not the right “entrance” UX; we want destination-like feedback.
- **Include**:
  - The difference between “button is busy” vs “next screen has started”
  - Relatable examples (search, generation, checkout-like flows)
- **Length**: short is fine—hand off to the technical chapters.

---

## For the `02-next-tools.md` writer
Please write the **Draft** section in `texts/chapters/02-next-tools.md`. Summarize what `loading.tsx` and streaming can do—and their start conditions—so the next chapter’s “surprise” lands cleanly.

- **Goal**: Fairly introduce App Router tools while establishing: both only help *after rendering starts*.
- **Include**:
  - `loading.tsx` = route render-time loading UI
  - streaming = progressive rendering once the response starts
  - both have a “start point” (setup for the next chapter)

---

## For the `03-no-ui-gap-timeline.md` writer
Please write the **Draft** section in `texts/chapters/03-no-ui-gap-timeline.md`. This is the “aha” chapter: explain that `proxy.ts` delay happens **before rendering starts**, using the timeline diagram placeholder.

- **Goal**: Make it clear this is an ordering problem (request-time vs render-time), not “Next is broken”.
- **Required**: Use the `[[ASSET: diagram | ...]]` placeholder and explain the diagram in plain language.
- **Include**:
  - request → `proxy.ts` delay → routing/render → `loading.tsx`/streaming
  - therefore `loading.tsx`/streaming cannot fill the “No UI gap”

---

## For the `04-demo-overview.md` writer
Please write the **Draft** section in `texts/chapters/04-demo-overview.md`. Make the demo reproducible: concrete steps + what to observe.

- **Goal**: Same UI and flow (Entrance → Detail), different strategies; proxy delay is the “magnifier”.
- **Include**:
  - Enable Proxy and set delay (ms) in Settings
  - Try all three modes under the same condition
  - Observe: (1) whether a No UI gap exists, (2) what happens after the response starts

---

## For the `04a-demo-loading.md` writer
Please write the **Draft** section in `texts/chapters/04a-demo-loading.md`. Compare Proxy OFF vs ON to demonstrate: `loading.tsx` helps after start, not before start.

- **Goal**: Show (observationally) that the No UI gap occurs *before* `loading.tsx` can appear.
- **Required**: Keep both `[[ASSET: video | ...]]` lines and write a short “what you should notice” right after each placeholder.

---

## For the `04b-demo-streaming.md` writer
Please write the **Draft** section in `texts/chapters/04b-demo-streaming.md`. Contrast: streaming feels great when Proxy is OFF, but the No UI gap remains when Proxy is ON.

- **Goal**: Streaming improves “after start”, but can’t rescue “before start”.
- **Required**: Keep both `[[ASSET: video | ...]]` lines and make the observation points explicit.

---

## For the `04c-demo-overlay.md` writer
Please write the **Draft** section in `texts/chapters/04c-demo-overlay.md`. Describe the single experience where Proxy is ON but overlay fills the gap immediately.

- **Goal**: Show how overlay turns “dead air” into destination-like continuity.
- **Required**: Keep the `[[ASSET: video | ...]]` line and write:
  - what it *feels like*
  - what visibly changed vs the other modes

---

## For the `05-experience-proxy.md` writer
Please write the **Draft** section in `texts/chapters/05-experience-proxy.md`. Define the pattern and its design rules.

- **Goal**: Turn the overlay into a reusable pattern (“Experience Proxy”), with constraints that keep it honest.
- **Include**:
  - definition: “a proxy of the final experience”, not just “a loader”
  - rule: match layout/content closely for seamlessness
  - a note on honesty (don’t “lie UI”)

---

## For the `06-overlay-placement-and-control.md` writer
Please write the **Draft** section in `texts/chapters/06-overlay-placement-and-control.md`. Explain placement (layout-level) and control (store-driven) from an implementation perspective.

- **Goal**: Make the “don’t put it in page.tsx” reasoning obvious (unmount/flicker) and explain the responsibilities split.
- **Required**: Keep the `[[ASSET: diagram | ...]]` line and describe the component tree in words.
- **Include**:
  - layout persists across navigations
  - pages trigger; layout renders (separation of concerns)

---

## For the `07-when-to-use-and-pitfalls.md` writer
Please write the **Draft** section in `texts/chapters/07-when-to-use-and-pitfalls.md`. This is the guardrails chapter; bullet-heavy is fine.

- **Goal**: Clarify best use cases (entrances) and pitfalls (failure, double-submit, dismissal, honesty).
- **Include**:
  - failure/recovery handling
  - double-submit / repeated navigation
  - why “dismiss conditions” must be explicit

---

## For the `08-takeaway.md` writer
Please write the **Draft** section in `texts/chapters/08-takeaway.md`. End with a sticky contrast and a simple decision rule.

- **Goal**: Leave the reader with a memorable summary:
  - Next.js improves “after start”
  - `proxy.ts` can block “before start”
  - Experience Proxy fills the gap (“show the destination first”)


