# 7) When to use this pattern (and pitfalls)

## Purpose
- Prevent misuse and provide guardrails.

## Bridge
- Previous: how to implement.
- Next: summarize the core lesson and decision rule.

## Key points (must hit)
- Best for entrances: task creation, generation, checkout-like flows, “start something” actions.
- Pitfalls to explicitly cover:
  - failure states and recovery (dismiss overlay / show error)
  - double-submit / repeated navigation
  - ensuring overlay is dismissed correctly
  - avoiding “lying UI” (show believable progress/shell)

## Assets / demo notes
- Optional: short checklist or “decision tree” box.

## Repo references (optional)
- `components/overlay.tsx`
- `components/settings-panel.tsx` (if discussing toggles/testing)

## Draft
[[ASSET: box | Optional: decision checklist (“Use overlay when… / Don’t when…”)]]

This pattern is intentionally narrow: it’s a **feedback mechanism for the “No UI gap”** (the time before Next.js can render the destination and show `loading.tsx` / streaming). Use it where that gap would otherwise break user trust, and avoid it where it would create new confusion or correctness risks.

### When it’s a great fit (the “entrance” test)
- **A single, high-intent “Start” action**: click “Generate”, “Create”, “Checkout”, “Pay”, “Publish”, “Run”.
  - **Why it fits**: the user expects a transition; they’re not scanning lists or doing quick taps.
- **User expects immediate acknowledgment**: you must reassure “I got your click” even if the network might stall before navigation begins.
  - Example: submit → navigate to a detail/result page (like this repo’s Entrance → Detail).
- **The destination can show a believable shell instantly**:
  - **Show**: the destination page frame, the query/identifier you’re acting on, and a minimal “working…” skeleton.
  - **Avoid**: fake percent progress unless you can justify it (see “honesty” below).
- **The action is idempotent (or can be made idempotent)**:
  - If two clicks happen, the backend can safely dedupe or return the same result.

### When you should *not* use it
- **Low-intent navigation** (browsing links, back/forward, opening lots of items).
  - You’ll annoy users by constantly covering the UI, and you risk fighting the browser’s native navigation affordances.
- **Actions with side effects you can’t safely repeat** (payments, destructive ops) *unless* you have strong idempotency controls.
- **When the destination can already respond quickly and reliably**.
  - If there’s no No UI gap in real life, an overlay is extra complexity.
- **When you can’t define a crisp dismiss condition**.
  - “We’ll hide it when it feels done” is how overlays get stuck.

### Guardrails: failure + recovery (must be designed up front)
The overlay is not just a loading indicator—it’s a temporary UI state. That means it must have **explicit failure semantics** and a **recovery path**.

- **Treat “navigation failed to start” as a first-class error**
  - The whole point of the overlay is that navigation might be blocked before Next.js renders anything.
  - Your UI needs a plan for: request timeout, offline, auth redirect, 4xx/5xx, and “page never loads”.
- **Show something actionable**
  - **Message**: what happened in plain language (“We couldn’t load the result page.”).
  - **Actions**:
    - **Retry** (re-attempt navigation / re-trigger the action).
    - **Cancel / go back** (return to Entrance with inputs preserved).
    - **Edit** (jump to the entrance to adjust the query/params).
- **Preserve user input**
  - Don’t make users retype after a failed transition. Preserve the form state or query params.
- **Prefer “recoverable by default”**
  - If you have a recoverable failure (transient network), offer retry.
  - If it’s a non-recoverable failure (validation), dismiss and keep the user at the entrance with a clear message.

### Guardrails: double-submit + repeated navigation
Overlays commonly get added *because* navigation is flaky; that’s exactly when users click twice. If you don’t handle this, you’ll create duplicate work and inconsistent UI.

- **Disable the trigger immediately**
  - Disable the submit button as soon as the click is accepted.
  - Show a “working” state on the button itself (so the user doesn’t keep trying).
- **Use an explicit “run id” / attempt token**
  - Generate a unique id per attempt (client or server).
  - Store it alongside overlay state.
  - If multiple attempts are fired, only the latest attempt is allowed to dismiss or update the overlay.
- **Make the server idempotent**
  - For side-effectful actions, require an idempotency key and dedupe.
  - If the backend can’t dedupe, the UI cannot reliably prevent double-submit (because retries and back/forward exist).
- **Handle “repeat navigation” explicitly**
  - Users may click the same entrance action again, or use back/forward while an attempt is in flight.
  - Ensure your overlay state is resilient: don’t get stuck “visible” because an old attempt never completed.

### “Dismiss conditions” must be explicit (or the overlay will lie)
The core rule: **the overlay must only exist while you can’t show the real destination.** That means you must define *exactly* when it hides—and you must be able to test those conditions.

- **Pick one primary dismiss event**
  - **Success**: the destination UI is visible (route changed + content mounted).
  - **Failure**: you surfaced an error state with recovery actions.
  - **Cancel**: user explicitly chose to stop waiting.
- **Define what “success” means in your app**
  - Route changed is not always enough (streaming can show partial UI).
  - Content mounted is not always enough (it could mount an error).
  - A pragmatic rule: dismiss when the destination renders a stable “shell” for the attempted query/run id.
- **Add a fallback timeout**
  - If your success condition never happens, you need a deterministic escape hatch.
  - After \(N\) seconds, switch to a failure UI: “Still working—retry or go back.”
- **Do not rely on implicit cleanup**
  - “It will unmount on navigation” is exactly what fails during the No UI gap.
  - Overlays must be dismissed by explicit state transitions, not by hope.

### Honesty: don’t ship “lying UI”
This pattern is a trust trade: you’re showing a destination shell before you actually have it. That’s fine—**as long as you’re honest about what you know**.

- **Be precise about certainty**
  - Safe to say: “Loading result page…” / “Fetching…” / “Connecting…”
  - Avoid: “Almost done”, “50%”, “Generating…” unless you can back it with real signals.
- **Show evidence, not vibes**
  - Show the user’s input (query, parameters, order id).
  - Show a skeleton consistent with what will appear next.
- **Don’t hide errors to keep the illusion**
  - If the destination can’t load, acknowledge it and provide next steps.

### Minimal checklist (printable)
- **Use it when**: one high-intent action → destination is meaningful → No UI gap would cause uncertainty.
- **Require**:
  - explicit success/failure/cancel dismiss conditions
  - retry + back/edit recovery
  - double-submit protection (disable + idempotency + run id)
  - a timeout fallback
  - honest copy and believable shell (no fake progress)


